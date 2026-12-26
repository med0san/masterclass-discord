# Dessine les icônes de l'appli (python3 icones.py)
import base64, pathlib
from playwright.sync_api import sync_playwright
P = pathlib.Path(__file__).parent; O = P / '../../cavale/public'; f = base64.b64encode((O / 'fonts/titre-800.woff2').read_bytes()).decode()
def page(marge): return f'''<style>@font-face{{font-family:T;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}body{{width:512px;height:512px;background:#101f5c;display:grid;place-items:center}}
.p{{box-sizing:border-box;width:{512-2*marge}px;height:{512-2*marge}px;background:#1f3fa6;border:34px solid #1e7b4f;border-radius:26px;box-shadow:inset 0 0 0 9px #0e4a2f;position:relative;overflow:hidden}}
b{{position:absolute;inset:0;font:800 {int((512-2*marge)*.98)}px/.86 T;color:#f3f7f2;text-align:center}}i{{position:absolute;width:15%;height:15%;border-radius:50%;background:#ffb524;left:58%;top:43%}}</style><div class=p><b>C</b><i></i></div>'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(viewport={'width': 512, 'height': 512})
    for nom, m in (('icone-512', 0), ('icone-masque', 70)):
        g.set_content(page(m)); g.wait_for_timeout(200); g.screenshot(path=str(O / f'{nom}.png'))
    b.close()
from PIL import Image
for t in (192, 180): Image.open(O / 'icone-512.png').convert('RGB').resize((t, t), Image.LANCZOS).save(O / f'icone-{t}.png')
