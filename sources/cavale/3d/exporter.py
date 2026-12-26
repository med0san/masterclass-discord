import glob, os; from PIL import Image, ImageFilter
O = '/home/claude/masterclass-discord/cavale/public/img'; os.makedirs(O, exist_ok=True); A = '/home/claude/art/out'
K = ['concierge', 'facteur', 'livreur', 'electricien', 'chat', 'mamie']
def cadre(im, marge=6):
    b = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); return im.crop((max(0, b[0] - marge), max(0, b[1] - marge), min(im.width, b[2] + marge), min(im.height, b[3])))
def ok(f): return os.path.exists(f)
for k in K:
    f = f'{A}/f-{k}-icone.png'
    if ok(f): Image.open(f).resize((192, 192), Image.LANCZOS).save(f'{O}/icone-{k}.webp', quality=86, method=6)
    for p, H in (('pose', 760), ('gagne', 620), ('pris', 560)):
        f = f'{A}/f-{k}-{p}.png'
        if not ok(f): continue
        im = cadre(Image.open(f)); W = round(H * .86); im.thumbnail((W, H), Image.LANCZOS); c = Image.new('RGBA', (W, H)); c.paste(im, ((W - im.width) // 2, H - im.height)); c.save(f'{O}/{p}-{k}.webp', quality=84, method=6)
    fs = sorted(glob.glob(f'{A}/course/{k}-*.png'))
    if len(fs) == 12:
        w, h = 240, 264; s = Image.new('RGBA', (w * 12, h)); [s.paste(Image.open(x).resize((w, h), Image.LANCZOS), (i * w, 0)) for i, x in enumerate(fs)]; s.save(f'{O}/course-{k}.webp', quality=80, method=6)
for f in glob.glob(f'{A}/ic/*.png'):
    n = os.path.basename(f)[:-4]; im = Image.open(f); (cadre(im, 0) if n == 'podium' else im.resize((160, 160), Image.LANCZOS)).save(f'{O}/ic-{n}.webp', quality=86, method=6)
if ok(f'{A}/f-rue-allume.png'): Image.open(f'{A}/f-rue-allume.png').convert('RGB').save(f'{O}/rue.webp', quality=80, method=6)
if ok(f'{A}/f-rue-eteint.png') and ok(f'{A}/f-rue-allume.png'):
    a, b = Image.open(f'{A}/f-rue-allume.png').convert('RGBA'), Image.open(f'{A}/f-rue-eteint.png').convert('RGB'); H = a.height; y0, y1 = round(H * .14), round(H * .48); m = Image.new('L', a.size, 0); m.paste(255, (0, y0 + 40, a.width, y1 - 40)); m = m.filter(ImageFilter.GaussianBlur(22)); b = b.convert('RGBA'); b.putalpha(m); b.save(f'{O}/rue-eteinte.webp', quality=72, method=6)
if ok(f'{A}/f-cle.png'):
    im = Image.open(f'{A}/f-cle.png').convert('RGB'); r = 1200 / 630; h = round(im.width / r); im.crop((0, (im.height - h) // 2, im.width, (im.height - h) // 2 + h)).resize((1200, 630), Image.LANCZOS).save(f'{O}/affiche.jpg', quality=88, progressive=True)
print({f: os.path.getsize(f'{O}/{f}') // 1024 for f in sorted(os.listdir(O))})
