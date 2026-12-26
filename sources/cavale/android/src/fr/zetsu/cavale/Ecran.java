package fr.zetsu.cavale;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.FrameLayout;
import java.util.ArrayList;
import java.util.List;

/** L'écran de Cavale : le site dans une WebView, plus ce que le navigateur ne sait pas faire (GPS écran éteint, notifications). */
public class Ecran extends Activity {
  static final String BASE = "https://maths.zetsu.fr/cavale/";
  static volatile boolean visible = false;
  WebView web; private GeolocationPermissions.Callback geoRep; private String geoSite; private PermissionRequest demande;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b); Pisteur.canaux(this);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this); web.setBackgroundColor(0xFF160C3D); FrameLayout f = new FrameLayout(this); f.setBackgroundColor(0xFF160C3D); f.addView(web); setContentView(f);
    if (Build.VERSION.SDK_INT >= 30) f.setOnApplyWindowInsetsListener((v, i) -> { Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime()); v.setPadding(s.left, s.top, s.right, s.bottom); return WindowInsets.CONSUMED; });
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setGeolocationEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100);
    web.addJavascriptInterface(new Pont(), "CavaleAndroid");
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) { Uri u = r.getUrl(); if (chezNous(u)) return false; try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { } return true; }
      @Override public void onReceivedError(WebView w, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) w.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><body style='background:#160c3d;color:#ffffff;font:20px sans-serif;padding:30vh 24px;text-align:center'><h2>Pas de réseau</h2><p>Vérifie ta connexion.</p><a style='color:#ffcb2e;font-size:24px' href='" + BASE + "'>Réessayer</a>", "text/html", "utf-8", null); }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public void onGeolocationPermissionsShowPrompt(String site, GeolocationPermissions.Callback c) { if (!BASE.startsWith(site)) { c.invoke(site, false, false); return; } if (a(Manifest.permission.ACCESS_FINE_LOCATION)) c.invoke(site, true, false); else { geoRep = c; geoSite = site; List<String> l = new ArrayList<>(); l.add(Manifest.permission.ACCESS_FINE_LOCATION); l.add(Manifest.permission.ACCESS_COARSE_LOCATION); if (Build.VERSION.SDK_INT >= 33) l.add(Manifest.permission.POST_NOTIFICATIONS); requestPermissions(l.toArray(new String[0]), 1); } }
      @Override public void onPermissionRequest(PermissionRequest r) { runOnUiThread(() -> { if (!BASE.startsWith(r.getOrigin().toString())) { r.deny(); return; } List<String> l = new ArrayList<>(); for (String x : r.getResources()) { if (x.equals(PermissionRequest.RESOURCE_AUDIO_CAPTURE) && !a(Manifest.permission.RECORD_AUDIO)) l.add(Manifest.permission.RECORD_AUDIO); if (x.equals(PermissionRequest.RESOURCE_VIDEO_CAPTURE) && !a(Manifest.permission.CAMERA)) l.add(Manifest.permission.CAMERA); } if (l.isEmpty()) r.grant(r.getResources()); else { demande = r; requestPermissions(l.toArray(new String[0]), 2); } }); }
    });
    web.setDownloadListener((u, a2, c, m, t) -> { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u.contains("Cavale.apk") ? "https://maths.zetsu.fr/appli-cavale" : u))); } catch (Exception e) { } });
    ouvrir(getIntent(), b == null);
  }
  private static boolean chezNous(Uri u) { return u != null && "https".equals(u.getScheme()) && "maths.zetsu.fr".equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/cavale"); }
  private void ouvrir(Intent i, boolean premier) { Uri u = i == null ? null : i.getData(); if (chezNous(u)) web.loadUrl(u.toString()); else if (premier || web.getUrl() == null) web.loadUrl(BASE); }
  private boolean a(String p) { return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }
  @Override public void onRequestPermissionsResult(int n, String[] p, int[] r) {
    if (n == 1 && geoRep != null) { geoRep.invoke(geoSite, a(Manifest.permission.ACCESS_FINE_LOCATION) || a(Manifest.permission.ACCESS_COARSE_LOCATION), false); geoRep = null; }
    if (n == 2 && demande != null) { boolean ok = r.length > 0; for (int x : r) ok &= x == PackageManager.PERMISSION_GRANTED; if (ok) demande.grant(demande.getResources()); else demande.deny(); demande = null; }
  }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); ouvrir(i, false); }
  @Override protected void onStart() { super.onStart(); visible = true; }
  @Override protected void onStop() { visible = false; super.onStop(); }
  @Override public void onBackPressed() { moveTaskToBack(true); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

  class Pont {
    @JavascriptInterface public void demarrer(String code, String secret, int seq) { runOnUiThread(() -> { if (!a(Manifest.permission.ACCESS_FINE_LOCATION) && !a(Manifest.permission.ACCESS_COARSE_LOCATION)) return; try { startForegroundService(new Intent(Ecran.this, Pisteur.class).putExtra("code", code).putExtra("secret", secret).putExtra("seq", seq)); } catch (Exception e) { } }); }
    @JavascriptInterface public int version() { return 2; }
    @JavascriptInterface public void arreter() { stopService(new Intent(Ecran.this, Pisteur.class)); }
    @JavascriptInterface public void partager(String t) { runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Inviter tes potes"))); }
  }
}
