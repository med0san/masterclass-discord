package fr.zetsu.cavale;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.location.*;
import android.os.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import org.json.*;

/** Pendant une partie : envoie la position même écran éteint, et transforme les alertes du jeu en notifications. S'arrête avec la partie. */
public class Pisteur extends Service implements LocationListener {
  static final String DISCRET = "partie", FORT = "alertes";
  private HandlerThread fil; private Handler h; private LocationManager lm; private PowerManager.WakeLock verrou; private String code, secret; private int seq = -1, n = 100, rates = 0; private Location der; private long derT = 0, debut = 0;

  static void canaux(Context c) {
    NotificationManager m = c.getSystemService(NotificationManager.class); m.createNotificationChannel(new NotificationChannel(DISCRET, "Partie en cours", NotificationManager.IMPORTANCE_LOW));
    NotificationChannel f = new NotificationChannel(FORT, "Alertes du jeu", NotificationManager.IMPORTANCE_HIGH); f.enableVibration(true); f.setVibrationPattern(new long[]{0, 250, 100, 250}); f.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC); m.createNotificationChannel(f);
  }
  private PendingIntent ouvrir() { return PendingIntent.getActivity(this, 0, new Intent(this, Ecran.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT); }
  @Override public IBinder onBind(Intent i) { return null; }
  @Override public int onStartCommand(Intent i, int f, int id) {
    canaux(this); Notification no = new Notification.Builder(this, DISCRET).setSmallIcon(R.drawable.notif).setContentTitle("Cavale est en cours").setContentText("Ta position est partagée avec la partie.").setOngoing(true).setContentIntent(ouvrir()).build();
    try { if (Build.VERSION.SDK_INT >= 29) startForeground(1, no, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION); else startForeground(1, no); } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
    if (i == null || i.getStringExtra("code") == null) { stopSelf(); return START_NOT_STICKY; }
    code = i.getStringExtra("code"); secret = i.getStringExtra("secret"); seq = i.getIntExtra("seq", 0); rates = 0;
    if (fil == null) {
      debut = SystemClock.elapsedRealtime(); fil = new HandlerThread("pisteur"); fil.start(); h = new Handler(fil.getLooper()); verrou = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "cavale:partie"); verrou.acquire(3 * 3600_000L); lm = getSystemService(LocationManager.class);
      for (String p : new String[]{LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER}) try { if (lm.getAllProviders().contains(p)) lm.requestLocationUpdates(p, 2000, 0, this, fil.getLooper()); } catch (SecurityException e) { }
      h.post(battement);
    }
    return START_NOT_STICKY;
  }
  @Override public void onLocationChanged(Location l) { long t = SystemClock.elapsedRealtime(); if (der != null && LocationManager.NETWORK_PROVIDER.equals(l.getProvider()) && LocationManager.GPS_PROVIDER.equals(der.getProvider()) && t - derT < 20000) return; der = l; derT = t; }
  @Override public void onProviderEnabled(String p) { } @Override public void onProviderDisabled(String p) { } @Override public void onStatusChanged(String p, int s, Bundle b) { }

  private final Runnable battement = new Runnable() { @Override public void run() { envoyer(); if (h != null) h.postDelayed(this, Ecran.visible ? 5000 : 2500); } };
  private void envoyer() {
    if (SystemClock.elapsedRealtime() - debut > 3 * 3600_000L) { stopSelf(); return; } HttpURLConnection c = null;
    try {
      JSONObject o = new JSONObject().put("code", code).put("secret", secret).put("seq", seq); if (der != null && SystemClock.elapsedRealtime() - derT < 60000) o.put("la", der.getLatitude()).put("ln", der.getLongitude()).put("ac", Math.round(der.getAccuracy()));
      c = (HttpURLConnection) new URL(Ecran.BASE + "api/pos").openConnection(); c.setConnectTimeout(6000); c.setReadTimeout(6000); c.setRequestMethod("POST"); c.setDoOutput(true); c.setRequestProperty("Content-Type", "application/json"); try (OutputStream s = c.getOutputStream()) { s.write(o.toString().getBytes(StandardCharsets.UTF_8)); }
      int k = c.getResponseCode(); if (k == 404) { if (++rates > 3) stopSelf(); return; } if (k != 200) return; rates = 0; ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] t = new byte[4096]; try (InputStream s = c.getInputStream()) { for (int x; (x = s.read(t)) > 0; ) b.write(t, 0, x); }
      JSONObject r = new JSONObject(b.toString("UTF-8")); JSONArray a = r.optJSONArray("a"); seq = r.optInt("seq", seq); if (!Ecran.visible && a != null) for (int i = 0; i < a.length(); i++) notifier(a.getJSONObject(i));
    } catch (Exception e) { } finally { if (c != null) c.disconnect(); }
  }
  private void notifier(JSONObject e) { String tx = e.optString("tx"); getSystemService(NotificationManager.class).notify(n = n >= 108 ? 101 : n + 1, new Notification.Builder(this, FORT).setSmallIcon(R.drawable.notif).setContentTitle(e.optString("ti")).setContentText(tx).setStyle(new Notification.BigTextStyle().bigText(tx)).setCategory(Notification.CATEGORY_EVENT).setAutoCancel(true).setContentIntent(ouvrir()).build()); }
  @Override public void onTaskRemoved(Intent i) { stopSelf(); }
  @Override public void onDestroy() { if (lm != null) lm.removeUpdates(this); if (h != null) h.removeCallbacksAndMessages(null); if (fil != null) fil.quitSafely(); h = null; fil = null; if (verrou != null && verrou.isHeld()) verrou.release(); super.onDestroy(); }
}
