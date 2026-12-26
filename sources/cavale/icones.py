# Assemble l'icône de l'appli à partir du rendu 3D du Chat (python3 icones.py /chemin/chat-grand.png)
import sys, base64, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
O = pathlib.Path(__file__).parent / '../../cavale/public'; c = base64.b64encode(pathlib.Path(sys.argv[1]).read_bytes()).decode()
def page(k): return f'''<style>*{{margin:0}}body{{width:512px;height:512px;overflow:hidden;background:radial-gradient(circle at 50% 42%,#ffe04a,#ff9d1f 52%,#ff3d6e 100%);position:relative}}i{{position:absolute;inset:-50%;background:repeating-conic-gradient(from 4deg,#fff 0 9deg,#0000 9deg 20deg);opacity:.26;-webkit-mask:radial-gradient(#000,#0000 62%)}}img{{-webkit-mask:linear-gradient(#000 {100 if k > .7 else 82}%,#0000 {101 if k > .7 else 99}%);position:absolute;left:50%;bottom:{ {1: -46, .86: -44, .64: 0}[k] }px;width:{int(560 * k)}px;transform:translateX(-50%);filter:drop-shadow(0 12px 0 #160c3d66)}}</style><i></i><img src="data:image/png;base64,{c}">'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(viewport={'width': 512, 'height': 512})
    for nom, k in (('icone-512', 1), ('icone-masque', .86), ('../../sources/cavale/android/devant', .64)): g.set_content(page(k)); g.wait_for_timeout(300); g.screenshot(path=str(O / f'{nom}.png'))
    b.close()
for t in (192, 180): Image.open(O / 'icone-512.png').convert('RGB').resize((t, t), Image.LANCZOS).save(O / f'icone-{t}.png')
