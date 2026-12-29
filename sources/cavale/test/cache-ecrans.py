# Le cache-cache à l'écran : réglages tout prêts, planque, radio, appareil photo, photo reçue, élimination.
import subprocess, sys, os, json
from playwright.sync_api import sync_playwright
D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ecrans'; os.makedirs(D, exist_ok=True); errs = []; G = lambda dx, dy: {'latitude': 48.93831 + dy / 111320, 'longitude': 2.55765 + dx / 73150, 'accuracy': 8}
srv = subprocess.Popen(['node', 'server.cjs'], env={**os.environ, 'PORT': '8095', 'CAVALE_VITESSE': '4', 'CAVALE_OVERPASS': 'http://127.0.0.1:9/'}, stdout=subprocess.PIPE, text=True); srv.stdout.readline(); U = 'http://localhost:8095/cavale/'
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
        def tel(nom, g):
            c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1.5, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris', geolocation=g, permissions=['geolocation', 'camera', 'microphone'])
            p = c.new_page(); p.on('pageerror', lambda e: errs.append(f'{nom}: {e}')); return c, p
        def entrer(p, nom, code=''):
            p.goto(U + code); p.wait_for_timeout(2200); p.click('#fRejoindre button' if code else '[data-a=creer]'); p.fill('#nom', nom); p.click('#fNom button'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])')
        snap = lambda p, n: p.screenshot(path=f'{D}/{n}.png')
        c1, p = tel('Med', G(0, 0)); entrer(p, 'Med'); code = p.inner_text('#numeros').replace('\n', ''); c2, q = tel('Yanis', G(-60, 0)); entrer(q, 'Yanis', code); c3, r = tel('Lina', G(200, 60)); entrer(r, 'Lina', code)
        p.click('[data-a=terrain]'); q.click('.camp.chasseur [data-a=camp]'); p.click('.camp.fugitif [data-a=camp]'); r.click('.camp.fugitif [data-a=camp]'); p.click('[data-a=pret][data-v=essai]'); p.wait_for_timeout(500); p.evaluate("document.getElementById('salon').scrollTop=9999"); p.wait_for_timeout(300); snap(p, 'c1-salon')
        p.click('[data-a=reglages]'); p.wait_for_timeout(400); snap(p, 'c2-reglages'); [p.click('[data-a=pas][data-k=cachette][data-d="-1"]') or p.wait_for_timeout(120) for _ in range(2)]; p.click('#feuille [data-a=fermer]'); p.wait_for_timeout(200)
        p.click('[data-a=lancer]'); p.wait_for_timeout(1800); snap(p, 'c3-role'); p.click('#revelation'); q.click('#revelation'); r.click('#revelation'); p.wait_for_timeout(1500); snap(p, 'c4-avance'); print('radio pendant l’avance :', p.inner_text('#radioTexte')); p.click('[data-a=planquer]'); p.wait_for_timeout(1300)
        p.wait_for_function("document.getElementById('chronoTexte').textContent==='avant la fin'", timeout=40000); p.wait_for_timeout(5500); snap(p, 'c5-cache'); print('radio pendant la chasse :', p.inner_text('#radioTexte')); p.click('#radioBtn'); p.wait_for_timeout(600); print('après le bouton :', p.inner_text('#radioTexte'), p.locator('#talkie').count()); snap(p, 'c6-radio'); p.click('#radioBtn')
        print('casque chez le chasseur :', q.is_visible('#radioBtn')); q.wait_for_timeout(22000); snap(q, 'c7-chasseur'); c2.set_geolocation(G(12, 8)); q.wait_for_timeout(3500); q.click('[data-a=flash]'); q.wait_for_timeout(1500); snap(q, 'c8-appareil'); q.click('[data-a=declencher]'); q.wait_for_timeout(700)
        print('Med :', p.inner_text('#camp')); p.wait_for_timeout(2600); snap(p, 'c9-pris'); snap(r, 'c10-photo-juge'); r.click('[data-a=annulerPrise]') if r.locator('[data-a=annulerPrise]').count() else print('pas de bouton annuler chez', 'Lina'); p.wait_for_timeout(1500); print('après annulation :', p.inner_text('#camp'))
        c3.set_geolocation(G(330, 60)); r.wait_for_timeout(1900); snap(r, 'c11-dehors'); r.wait_for_timeout(5500); snap(r, 'c12-elimine'); print('Lina :', r.inner_text('#camp'))
        b.close()
finally:
    srv.terminate(); print('ERREURS', json.dumps(errs, ensure_ascii=False))
