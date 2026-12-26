# Une nouvelle version arrive : le téléphone doit se recharger tout seul à l'accueil et dans le salon, jamais en pleine partie
import subprocess, json, pathlib, time
from playwright.sync_api import sync_playwright
V = pathlib.Path('../../cavale/public/version.json'); orig = V.read_text(); vrai = json.loads(orig)['v']
def srv(): s = subprocess.Popen(['node', 'test/avec-robots.mjs'], stdout=subprocess.PIPE, text=True); s.stdout.readline(); return s
s = srv()
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader']); c = b.new_context(viewport={'width': 390, 'height': 844}, geolocation={'latitude': 48.953, 'longitude': 2.544}, permissions=['geolocation']); p = c.new_page(); n = []; p.on('load', lambda: n.append(1)); q404 = []; p.on('response', lambda r: q404.append(r.url) if r.status == 404 else None)
        p.goto('http://localhost:8092/cavale/'); p.wait_for_timeout(2500); print('chargements à jour :', len(n), '404 :', q404)
        V.write_text(json.dumps({'v': 'nouvelle', 'apk': 2})); s.terminate(); s.wait(); s = srv(); p.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); p.wait_for_timeout(1300); p.screenshot(path='/tmp/maj.png'); p.wait_for_timeout(3000); print('accueil : rechargé', len(n) == 2, '| pas de boucle', len(n) <= 2)
        p.evaluate("sessionStorage.clear()"); p.click('[data-a=creer]'); p.fill('#nom', 'Med'); p.click('#fNom button'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])'); av = len(n); p.wait_for_timeout(4000); print('salon : rechargé', len(n) == av + 1 or av == 3, '| revenu dans le salon', p.is_visible('#salon')); b.close()
finally: V.write_text(orig); s.terminate()
