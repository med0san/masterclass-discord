# Ouvre de vrais navigateurs « téléphone » dans une partie avec des robots et photographie chaque écran.
import subprocess, time, sys, os, json
from playwright.sync_api import sync_playwright
D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ecrans'; os.makedirs(D, exist_ok=True)
C = (48.9570, 2.5410); errs = []
srv = subprocess.Popen(['node', 'test/avec-robots.mjs'], stdout=subprocess.PIPE, text=True); print(srv.stdout.readline().strip())
def tel(b, nom, ios=False, dx=0):
    c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris', geolocation={'latitude': C[0] + dx, 'longitude': C[1], 'accuracy': 8}, permissions=['geolocation', 'camera', 'microphone'],
        user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1' if ios else 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36')
    p = c.new_page(); p.on('pageerror', lambda e: errs.append(f'{nom}: {e}')); p.on('console', lambda m: errs.append(f'{nom}: {m.text}') if m.type == 'error' else None); return c, p
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-gl=swiftshader'])
        c1, p = tel(b, 'hote'); snap = lambda pg, n: pg.screenshot(path=f'{D}/{n}.png')
        p.goto('http://localhost:8092/cavale/'); p.wait_for_timeout(2500); snap(p, '01-accueil')
        p.fill('#nom', 'Med'); p.click('[data-a=creer]'); p.wait_for_timeout(300); snap(p, '02-accord'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])'); code = p.inner_text('#numeros').replace('\n', ''); print('code', code)
        c2, q = tel(b, 'invite', True, .0002); q.goto(f'http://localhost:8092/cavale/{code}'); q.fill('#nom', 'Yanis'); q.click('#entree [type=submit]'); q.click('[data-a=accepter]'); q.wait_for_selector('#salon:not([hidden])')
        p.request.get(f'http://localhost:8092/robots/{code}/8'); p.wait_for_timeout(800); p.click('[data-a=zone]'); p.wait_for_timeout(3000); snap(p, '03-zone'); p.click('[data-a=zoneOk]'); p.wait_for_timeout(1500); snap(p, '04-lieux'); p.click('[data-a=salon]'); p.wait_for_timeout(400)
        p.click('.camp.chasseur [data-a=camp]'); q.click('.camp.fugitif [data-a=camp]'); p.wait_for_timeout(300); snap(p, '05-salon'); snap(q, '06-salon-invite'); p.evaluate("document.getElementById('salon').scrollTop=9999"); p.wait_for_timeout(200); snap(p, '07-salon-bas')
        p.click('[data-a=reglages]'); p.wait_for_timeout(300); snap(p, '08-reglages'); p.click('[data-a=pas][data-k=cachette][data-d="-1"]', click_count=4); p.click('#feuille [data-a=fermer]'); q.click('#moiPerso'); q.wait_for_timeout(300); snap(q, '09-perso'); q.click('[data-a=prendrePerso]')
        p.click('[data-a=lancer]'); p.wait_for_timeout(2500); snap(p, '10-cachette'); p.request.get('http://localhost:8092/a/40'); p.wait_for_timeout(6500); snap(p, '11-chasse'); snap(q, '12-fugitif')
        for i, (t, a, bb) in enumerate([(300, '13-chasseur-obj', '14-fugitif-obj'), (780, '15-chasseur-sorties', '16-fugitif-sorties')]):
            p.request.get(f'http://localhost:8092/a/{t}'); p.wait_for_timeout(6800); snap(p, a); snap(q, bb)
        p.request.get(f'http://localhost:8092/contact/{code}/Med/Yanis'); p.wait_for_timeout(1600); snap(p, '17-contact-chasseur'); snap(q, '18-contact-fugitif'); p.click('[data-a=menu]'); p.wait_for_timeout(300); snap(p, '19-menu'); p.click('[data-a=son]'); p.click('[data-a=pause]'); p.wait_for_timeout(300); p.click('[data-a=oui]'); q.wait_for_selector('.bande.stop:has-text("Pause demandée")', timeout=5000); q.wait_for_timeout(500); snap(q, '19b-pause'); p.click('[data-a=reprendreJeu]'); q.wait_for_timeout(1300); print('pause levée', q.locator('.bande.stop:has-text("Pause")').count() == 0)
        q.click('[data-a=poche]'); q.wait_for_timeout(400); snap(q, '20-poche'); q.locator('#pocheSortir').dispatch_event('pointerdown'); q.wait_for_timeout(1100)
        for j in ['serrure', 'interphone', 'fils', 'portrait']:
            q.request.get(f'http://localhost:8092/jeu/{code}/Yanis/{j}'); q.wait_for_timeout(900); snap(q, '21-' + j); q.click('#mjSortir'); q.wait_for_timeout(300)
        q.request.get(f'http://localhost:8092/photo/{code}/fugitif'); q.wait_for_timeout(1300); q.click('[data-a=photo]'); q.wait_for_timeout(1200); snap(q, '25-appareil'); q.click('[data-a=declencher]'); p.wait_for_timeout(1500); snap(p, '26-juger')
        t = p.locator('#touches [data-a=toucher]'); print('boutons toucher', t.count()); p.click('[data-a=codeCap]'); p.wait_for_timeout(300); snap(p, '27-code'); cc = q.request.get(f'http://localhost:8092/code/{code}/Yanis').text(); p.fill('#iCode', cc); p.click('#fCode button'); p.wait_for_timeout(1500); snap(q, '28-pris'); print('role de Yanis', q.inner_text('#camp'))
        p.locator('#talkie').dispatch_event('pointerdown'); q.wait_for_timeout(1800); snap(q, '29-talkie'); p.dispatch_event('body', 'pointerup')
        p.request.get('http://localhost:8092/a/1790'); p.wait_for_timeout(9000); p.wait_for_selector('#fin:not([hidden])', timeout=90000); p.wait_for_timeout(9000); snap(p, '30-fin'); p.evaluate("document.getElementById('fin').scrollTop=9999"); p.wait_for_timeout(300); snap(p, '31-fin-bas')
        p.click('[data-a=rejouer]'); p.wait_for_selector('#salon:not([hidden])'); p.click('[data-a=lancer]'); p.wait_for_selector('#jeu:not([hidden])'); p.click('[data-a=menu]'); p.click('[data-a=arreter]'); p.wait_for_timeout(300); p.click('[data-a=oui]'); p.wait_for_selector('#fin:not([hidden])', timeout=6000); print('arrêt', p.inner_text('#finTitre')); p.click('[data-a=rejouer]'); p.wait_for_timeout(700); print('retour salon', p.is_visible('#salon')); q.click('[data-a=quitter]'); q.wait_for_timeout(200); q.click('[data-a=oui]'); q.wait_for_timeout(500); q.click('[data-a=profil]'); q.wait_for_timeout(300); q.screenshot(path=f'{D}/32-profil.png'); q.click('[data-a=accueil]'); q.click('[data-a=regles]'); q.wait_for_timeout(300); snap(q, '33-regles'); q.click('#regles [data-a=accueil]'); q.click('[data-a=installer]'); q.wait_for_timeout(300); snap(q, '34-installer'); b.close()
finally:
    srv.terminate(); print('ERREURS', json.dumps(errs, ensure_ascii=False, indent=1))
