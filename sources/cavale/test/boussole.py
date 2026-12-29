# La flèche : boussole Android, boussole iPhone (avec accord), et direction de marche sans boussole.
import subprocess, os, json
from playwright.sync_api import sync_playwright
errs = []; srv = subprocess.Popen(['node', 'server.cjs'], env={**os.environ, 'PORT': '8100', 'CAVALE_OVERPASS': 'http://127.0.0.1:9/'}, stdout=subprocess.PIPE, text=True); srv.stdout.readline(); U = 'http://localhost:8100/cavale/'
IOS = "window.__dem=0;DeviceOrientationEvent.requestPermission=async()=>{__dem++;return 'granted'};"
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader'])
        def tel(nom, dx, code='', js=''):
            c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris', geolocation={'latitude': 48.9405, 'longitude': 2.548 + dx, 'accuracy': 8}, permissions=['geolocation', 'accelerometer', 'gyroscope', 'magnetometer']); c.add_init_script(js or '0'); p = c.new_page(); p.on('pageerror', lambda e: errs.append(f'{nom}: {e}'))
            p.goto(U + code); p.wait_for_timeout(1300); p.click('#fRejoindre button' if code else '[data-a=creer]'); p.fill('#nom', nom); p.click('#fNom button'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])'); return c, p
        ca, a = tel('Med', 0); code = a.inner_text('#numeros').replace('\n', ''); ci, i = tel('Ilyes', .0008, code, IOS); cf, f = tel('Saad', .0016, code)
        a.click('.camp.fugitif [data-a=camp]'); i.click('.camp.fugitif [data-a=camp]'); f.click('.camp.chasseur [data-a=camp]'); a.locator('[data-a=terrain]').first.click(); a.wait_for_timeout(500); a.click('[data-a=lancer]'); a.wait_for_timeout(1500); [p.click('#revelation') for p in (a, i, f)]; a.wait_for_timeout(1500)
        cap = lambda p: p.evaluate("(()=>{const v=document.querySelector('.moi .cap');return v.hasAttribute('hidden')?'cachée':v.style.transform})()"); print('avant :', cap(a)); a.click('#recentrer'); i.click('#recentrer')
        a.evaluate("setInterval(()=>dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute',{absolute:true,alpha:315,beta:20,gamma:0})),50)"); i.evaluate("setInterval(()=>{const e=new DeviceOrientationEvent('deviceorientation',{alpha:0,beta:10,gamma:0});Object.defineProperty(e,'webkitCompassHeading',{value:200});dispatchEvent(e)},50)")
        for k in range(1, 7): cf.set_geolocation({'latitude': 48.9405, 'longitude': 2.5496 + k * .00012, 'accuracy': 6}); f.wait_for_timeout(500)
        a.wait_for_timeout(1500); print('Android, attendu 45 :', cap(a)); print('iPhone, attendu 200 :', cap(i), '| accord demandé', i.evaluate('__dem'), 'fois'); print('en marchant vers l’est, attendu 90 :', cap(f)); a.screenshot(path='/tmp/pou/f1.png'); i.screenshot(path='/tmp/pou/f2.png'); f.click('#recentrer'); f.wait_for_timeout(800); f.screenshot(path='/tmp/pou/f3.png'); b.close()
finally:
    srv.terminate(); print('ERREURS', json.dumps(errs, ensure_ascii=False))
