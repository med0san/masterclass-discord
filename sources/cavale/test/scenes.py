# Accueil en mouvement : plusieurs instants, plus un écran Android étroit
import subprocess, sys
from playwright.sync_api import sync_playwright
s = subprocess.Popen(['node', 'test/avec-robots.mjs'], stdout=subprocess.PIPE, text=True); s.stdout.readline()
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader'])
        for n, w, h in (('a', 390, 844), ('b', 360, 640), ('c', 412, 915)):
            p = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True).new_page(); p.goto('http://localhost:8092/cavale/')
            for i, t in enumerate((1500, 1300, 1100)): p.wait_for_timeout(t); p.screenshot(path=f'/tmp/sc-{n}{i}.png')
        b.close()
finally: s.terminate()
