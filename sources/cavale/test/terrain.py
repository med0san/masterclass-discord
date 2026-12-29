# Vérifie le terrain tout prêt (La Poudrerie) à l'écran : bouton du salon, contour, carte de jeu, retour à un cercle.
import subprocess, sys, os, json
from playwright.sync_api import sync_playwright
D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ecrans'; os.makedirs(D, exist_ok=True); errs = []
srv = subprocess.Popen(['node', 'server.cjs'], env={**os.environ, 'PORT': '8093'}, stdout=subprocess.PIPE, text=True); srv.stdout.readline(); U = 'http://localhost:8093/cavale/'
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader'])
        def tel(nom, la, ln):
            c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1.5, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris', geolocation={'latitude': la, 'longitude': ln, 'accuracy': 8}, permissions=['geolocation'])
            p = c.new_page(); p.on('pageerror', lambda e: errs.append(f'{nom}: {e}')); return c, p
        def entrer(p, nom, code=''):
            p.goto(U + code); p.wait_for_timeout(2500); p.click('#fRejoindre button' if code else '[data-a=creer]'); p.fill('#nom', nom); p.click('#fNom button'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])')
        c1, p = tel('hote', 48.9383, 2.5570); entrer(p, 'Med'); p.wait_for_timeout(2500); p.screenshot(path=f'{D}/t1-salon.png'); code = p.inner_text('#numeros').replace('\n', '')
        c2, q = tel('invite', 48.9380, 2.5560); entrer(q, 'Yanis', code); q.wait_for_timeout(2500); print('invité voit le bouton :', q.locator('[data-a=terrain]').count())
        p.click('[data-a=terrain]'); p.wait_for_timeout(700); p.evaluate("document.getElementById('salon').scrollTop=9999"); p.wait_for_timeout(300); p.screenshot(path=f'{D}/t2-choisi.png'); print(p.inner_text('#reglagesResume')[:330].replace('\n', ' '))
        p.click('[data-a=zone]'); p.wait_for_timeout(7000); p.screenshot(path=f'{D}/t3-contour.png'); print(p.inner_text('#rayonTexte'))
        p.click('[data-a=zoneRefaire]'); p.wait_for_timeout(800); p.screenshot(path=f'{D}/t4-cercle.png'); p.click('#zoneBtns [data-a=terrain]'); p.wait_for_timeout(700); print('retour salon', p.is_visible('#salon'))
        p.click('[data-a=lancer]'); p.wait_for_selector('#jeu:not([hidden])'); p.wait_for_timeout(2500); p.click('#revelation'); q.click('#revelation'); p.wait_for_timeout(7000); p.screenshot(path=f'{D}/t5-jeu.png')
        c2.set_geolocation({'latitude': 48.9416, 'longitude': 2.5570, 'accuracy': 8}); q.wait_for_timeout(5000); q.screenshot(path=f'{D}/t6-invite.png')
        b.close()
finally:
    srv.terminate(); print('ERREURS', json.dumps(errs, ensure_ascii=False))
