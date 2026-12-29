# Le talkie avec un micro simulé : deux voix en même temps, rien chez les chasseurs, essai du micro, et un « iPhone » dont le son se bloque à l'ouverture du micro.
import subprocess, os, json
from playwright.sync_api import sync_playwright
errs = []; srv = subprocess.Popen(['node', 'server.cjs'], env={**os.environ, 'PORT': '8099', 'CAVALE_OVERPASS': 'http://127.0.0.1:9/'}, stdout=subprocess.PIPE, text=True); srv.stdout.readline(); U = 'http://localhost:8099/cavale/'
ESPION = "window.__v={n:0,pic:0,etat:'',files:0};const s=AudioBufferSourceNode.prototype.start;let fin=0;AudioBufferSourceNode.prototype.start=function(t){if(this.buffer&&this.buffer.sampleRate===8000){__v.n++;if(t<fin-.05)__v.files++;fin=Math.max(fin,t+this.buffer.duration);const d=this.buffer.getChannelData(0);for(const x of d)__v.pic=Math.max(__v.pic,Math.abs(x));__v.etat=this.context.state;}return s.apply(this,arguments)};"
IPHONE = "const G=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices),tous=[];const O=window.AudioContext;window.AudioContext=class extends O{constructor(){super();tous.push(this)}};window.__micros=0;navigator.mediaDevices.getUserMedia=async o=>{__micros++;const f=await G(o);if(__micros===1)for(const c of tous){await c.suspend();c.resume=()=>new Promise(()=>{});}return f};"
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
        def tel(nom, dx, code='', ios=False):
            c = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, locale='fr-FR', geolocation={'latitude': 48.9405, 'longitude': 2.548 + dx, 'accuracy': 8}, permissions=['geolocation', 'microphone'], **({'user_agent': UA} if ios else {})); c.add_init_script(ESPION + (IPHONE if ios else '')); p = c.new_page(); p.on('pageerror', lambda e: errs.append(f'{nom}: {e}'))
            p.goto(U + code); p.wait_for_timeout(1300); p.click('#fRejoindre button' if code else '[data-a=creer]'); p.fill('#nom', nom); p.click('#fNom button'); p.click('[data-a=accepter]'); p.wait_for_selector('#salon:not([hidden])'); return p
        a = tel('Med', 0); code = a.inner_text('#numeros').replace('\n', ''); i = tel('Ilyes', .0005, code, True); f = tel('Saad', .001, code); h = tel('Zaid', .002, code)
        f.click('[data-a=essaiMicro]'); f.wait_for_timeout(1500); f.screenshot(path='/tmp/pou/t-essai.png'); f.wait_for_timeout(3200); print('essai du micro :', f.inner_text('#essaiTexte').replace('\n', ' '), f.evaluate('__v.n')); f.click('#feuille [data-a=fermer]'); f.evaluate('__v.n=0;__v.files=0')
        for p in (a, i, f): p.click('.camp.fugitif [data-a=camp]')
        h.click('.camp.chasseur [data-a=camp]'); a.locator('[data-a=terrain]').first.click(); a.wait_for_timeout(500); a.click('[data-a=lancer]'); a.wait_for_timeout(1500); [p.click('#revelation') for p in (a, i, f, h)]; a.wait_for_timeout(800)
        def doigt(p):
            r = p.locator('#talkie').bounding_box(); s = p.context.new_cdp_session(p); return lambda t: s.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [] if t == 'touchEnd' else [{'x': r['x'] + r['width'] / 2, 'y': r['y'] + r['height'] / 2}]})
        da, di = doigt(a), doigt(i); di('touchStart'); i.wait_for_timeout(4000); di('touchEnd'); i.wait_for_timeout(600); print('iPhone bloqué, puis relancé : reçu', f.evaluate('__v')); f.evaluate('__v.n=0;__v.files=0')
        da('touchStart'); di('touchStart'); a.wait_for_timeout(2500); f.screenshot(path='/tmp/pou/t-deux.png'); print('bandeau :', f.locator('.parle').inner_text()); a.wait_for_timeout(1500); da('touchEnd'); di('touchEnd'); a.wait_for_timeout(600)
        print('deux voix : reçu', f.evaluate('__v'), '| chasseur', h.evaluate('__v.n')); i.wait_for_timeout(16000); di('touchStart'); i.wait_for_timeout(1500); di('touchEnd'); print('iPhone, demandes de micro :', i.evaluate('__micros')); b.close()
finally:
    srv.terminate(); print('ERREURS', json.dumps(errs, ensure_ascii=False))
