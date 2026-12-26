from persos3d import *
KK = '/home/claude/kaykit-game-assets/kaykit-city-builder-bits-1.0'
import glob, os
def gltf(nom, loc, rot=0, ech=1.0):
    if 'io_scene_gltf2' not in bpy.context.preferences.addons: bpy.ops.preferences.addon_enable(module='io_scene_gltf2')
    f = [x for x in glob.glob(KK + '/**/' + nom + '.gltf', recursive=True)][0]; av = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); n = [o for o in bpy.data.objects if o not in av]
    M = TR(loc, (0, 0, rot), ech)
    for o in n:
        if o.parent is None: o.matrix_world = M @ o.matrix_world
        if o.type == 'MESH':
            for s in o.material_slots:
                b = next((x for x in s.material.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'), None)
                if b: b.inputs['Roughness'].default_value = .28; b.inputs['Coat Weight'].default_value = .7
            d = o.modifiers.new('b', 'BEVEL'); d.width = .012; d.segments = 2; d.limit_method = 'ANGLE'
    return n
def mouille(col='#1a1240'):
    m = bpy.data.materials.new('sol'); m.use_nodes = True; t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = hexa(col)
    co = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = .55; n.inputs['Detail'].default_value = 5; r = t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value = .42; r.inputs[2].default_value = .62; r.inputs[3].default_value = .07; r.inputs[4].default_value = .42; t.links.new(co.outputs['Object'], n.inputs['Vector']); t.links.new(n.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], b.inputs['Roughness'])
    g = t.nodes.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value = 26; bu = t.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .10; bu.inputs['Distance'].default_value = .02; t.links.new(co.outputs['Object'], g.inputs['Vector']); t.links.new(g.outputs[0], bu.inputs['Height']); t.links.new(bu.outputs[0], b.inputs['Normal']); b.inputs['Specular IOR Level'].default_value = .9; return m
def melange(a, b, k): A, B = hexa(a), hexa(b); f = lambda x: round(255 * (12.92 * x if x <= .0031308 else 1.055 * x ** (1 / 2.4) - .055)); return '#' + ''.join(f'{f(A[i] * (1 - k) + B[i] * k):02x}' for i in range(3))
BRUME = '#4a2fa8'
def immeuble(cote, y0, y1, h, col, rng, boutique=None, x=2.55, fen=('#ffd76a', '#ffb347', '#ff7ab8', '#7ad8ff')):
    """façade le long de la rue ; cote=-1 gauche, 1 droite"""
    k = min(.62, max(0, y0 - 2) / 34); c = mat(melange(col, BRUME, k), .75, .05); L = y1 - y0; cy = (y0 + y1) / 2; I = Matrix(); prof = 2.2
    boite(I, (cote * (x + prof), cy, h / 2), (prof, L / 2 - .02, h / 2), c, b=.02, seg=2); cl = mat(melange('#f1e6ff', BRUME, k + .1), .6, .1)
    for z in (1.95, h): boite(I, (cote * (x - .03), cy, z), (.10, L / 2, .07), cl, b=.3, seg=2)
    et = int((h - 2.2) / 1.15); nf = max(1, int(L / 1.05)); vol = mat(melange(rng.choice(['#12cdb4', '#ff5fa2', '#3f5bff', '#ffcb2e', '#ff7a1a']), BRUME, k), .55, .15)
    for e in range(et):
        for f in range(nf):
            y = y0 + (f + .5) * L / nf; z = 2.75 + e * 1.15; al = rng.random() < .52; q = rng.choice(fen); m = mat(q, .5, 0, emit=(2.6 if al else 0) * (1 - k * .5)) if al else mat('#1a1548', .1, .9)
            boite(I, (cote * (x - .01), y, z), (.03, .24, .36), cl, b=.2, seg=1); boite(I, (cote * (x - .045), y, z), (.02, .195, .31), m, b=.1, seg=1); boite(I, (cote * (x - .07), y, z), (.012, .014, .31), cl, b=.1, seg=1)
            if rng.random() < .75:
                for s in (-1, 1): boite(I, (cote * (x - .05), y + s * .36, z), (.022, .11, .36), vol, b=.2, seg=1)
            if rng.random() < .3: boite(I, (cote * (x - .16), y, z - .42), (.16, .3, .03), cl, b=.2, seg=1); [tube(I, [(cote * (x - .3), y - .28 + i * .14, z - .4), (cote * (x - .3), y - .28 + i * .14, z - .12)], .011, mat('#120c30', .3, .6), res=3, fin=False) for i in range(5)]; tube(I, [(cote * (x - .3), y - .3, z - .11), (cote * (x - .3), y + .3, z - .11)], .017, mat('#120c30', .3, .6), res=3)
    if boutique:
        t, ce = boutique; m = mat(ce, .5, 0, emit=1.7); boite(I, (cote * (x - .02), cy, .92), (.04, L / 2 - .25, .62), mat(melange('#fff0c8', ce, .25), .5, 0, emit=2.3 * (1 - k * .5)), b=.1, seg=2)
        bas = mat(melange(ce, '#1a1048', .55 + k * .3), .5, .4); boite(I, (cote * (x - .06), cy, .34), (.05, L / 2 - .2, .22), bas, b=.2, seg=2); boite(I, (cote * (x - .06), cy, 1.52), (.05, L / 2 - .2, .10), bas, b=.2, seg=2)
        nb = max(2, int(L / 1.1))
        for i in range(nb + 1): boite(I, (cote * (x - .07), y0 + .24 + i * (L - .48) / nb, .92), (.03, .035, .64), bas, b=.1, seg=1)
        for i in range(int(L / .3)):
            if rng.random() < .8: hh = rng.uniform(.06, .24); boite(I, (cote * (x - .075), y0 + .4 + i * .29, .56 + hh), (.01, rng.uniform(.05, .11), hh), mat(melange(rng.choice(['#ff5fa2', '#12cdb4', '#ffb01f', '#6a5bff', '#ff6a3d', '#3aa0e8']), '#fff0c8', .12), .5, .2, emit=.55), b=.3, seg=2)
        n = int((L - .3) / .26)
        for i in range(n): boite(I, (cote * (x - .30), y0 + .28 + i * .26, 1.70), (.32, .13, .035), mat(ce if i % 2 else '#fff6ff', .6, .1), rot=(0, cote * 22, 0), b=.2, seg=1)
def enseigne(cote, y, z, t, col, forme='rect', x=2.55, vert=False, ta=.34):
    I = Matrix(); w = len(t) * ta * .40 + .12; X = cote * (x - (.34 if vert else w) - .12); n = mat('#150d38', .3, .8); m = mat(col, .4, 0, emit=5); bl = mat('#ffffff', .4, 0, emit=4)
    if forme == 'croix':
        for s in ((.34, .13), (.13, .34)): boite(I, (cote * (x - .5), y, z), (s[0], .07, s[1]), m, b=.2, seg=2); 
        boite(I, (cote * (x - .5), y + .02, z), (.40, .05, .19), n, b=.2); boite(I, (cote * (x - .5), y + .02, z), (.19, .05, .40), n, b=.2); return
    if vert:
        H = len(t) * ta * .52 + .12; boite(I, (X, y, z), (.30, .07, H), n, b=.5); 
        for i, c in enumerate(t): texte(I, c, m, ta * 1.25, .02, .006, loc=(X, y - .09, z + H - .12 - ta * .52 - i * ta * 1.04))
        for s in (-1, 1): tube(I, [(X + s * .27, y - .08, z - H + .06), (X + s * .27, y - .08, z + H - .06)], .016, bl, res=4)
    else: boite(I, (X, y, z), (w, .07, ta * .78), n, b=.6); texte(I, t, m, ta, .02, .006, loc=(X, y - .09, z)); tore(I, (X, y - .075, z), 1, .012 / w, bl, rot=(90, 0, 0), sc=(w - .05, ta * .78 - .05, w)) if forme == 'rond' else None
    tube(I, [(X + cote * .3, y, z), (cote * x, y, z)], .025, n, res=4)
def lampadaire(cote, y, x=1.95, allume=True):
    I = Matrix(); n = mat('#241a5c', .3, .8); tube(I, [(cote * x, y, 0), (cote * x, y, 3.0), (cote * (x - .12), y, 3.35), (cote * (x - .55), y, 3.45)], [.055, .04, .036, .03], n); sup(I, (cote * x, y, .12), (.12, .12, .14), n, e=.7); coque(I, (cote * (x - .62), y, 3.38), (.2, .2, .14), n, ep=.03); sup(I, (cote * (x - .62), y, 3.36), (.14, .14, .07), mat('#ffd27a', .4, 0, emit=16)); lampe('SPOT', (cote * (x - .62), y, 3.28), 260, '#ffb648', (cote * (x - .9), y - .2, 0), .12, 118)
def etoiles_lune(y=46):
    I = Matrix(); rng = random.Random(3)
    for i in range(70): sup(I, (rng.uniform(-16, 16), y, rng.uniform(9, 34)), (.04,) * 3, mat('#ffffff', .5, 0, emit=rng.uniform(1, 3.4).__round__()), nu=6, nv=4)
def mot(I, t, m, taille, ep, bev, loc, font='/home/claude/art/bungee.ttf', esp=1.06):
    av = {'C': 628, 'A': 700, 'V': 700, 'L': 640, 'E': 640}; tot = sum(av[c] for c in t); x = -tot / 2
    for c in t: texte(I, dict(zip('CAVLE', '12345'))[c] if font == 'trait' else c, m, taille, ep, bev, font='/home/claude/art/titre.ttf', loc=(loc[0] + (x + av[c] / 2) / 1000 * taille * 1.18 * esp, loc[1], loc[2])); x += av[c]
def rue(titre=True, voitures=True, seed=11, ytitre=4.6, ztitre=6.1, tt=1.12):
    rng = random.Random(seed); I = Matrix(); g = bpy.data.meshes.new('sol'); g.from_pydata([(-14, -14, 0), (14, -14, 0), (14, 60, 0), (-14, 60, 0)], [], [(0, 1, 2, 3)]); obj(g, I, mouille(), False)
    for c in (-1, 1): boite(I, (c * 2.6, 20, .06), (.75, 36, .07), mat('#3a2c86', .35, .5), b=.15, seg=2); boite(I, (c * 1.88, 20, .055), (.06, 36, .075), mat('#8f7bea', .4, .4), b=.2, seg=2)
    for i in range(6): boite(I, (-1.45 + i * .58, 1.2, .004), (.17, .85, .003), mat('#efe9ff', .35, .4), b=.1, seg=1)
    for i in range(9): boite(I, (0, 4 + i * 2.6, .004), (.05, .6, .003), mat('#cfc4ff', .4, .3), b=.1, seg=1)
    cols = ['#7a3fe0', '#ff6aa0', '#3a56d8', '#ff9150', '#17a89a', '#9b4fe6', '#e0487f', '#4b6bff']; bou = [('TABAC', '#ff3d5e'), ('KEBAB', '#ffb01f'), ('BOULANGERIE', '#ffd23e'), ('PHARMACIE', '#2ee68a'), ('LAVERIE', '#38d0ff'), ('PIZZA', '#ff6a3d'), ('COIFFEUR', '#ff5fc4'), ('BAR', '#a47bff')]
    j = 0
    for c in (-1, 1):
        y = -10.2 if c < 0 else -9.4
        while y < 30: L = rng.uniform(2.6, 3.9); immeuble(c, y, y + L, rng.uniform(5.2, 8.6) + max(0, y) * .05, cols[j % 8], rng, bou[j % 8] if y < 20 else None); y += L; j += 1
    enseigne(-1, .9, 2.75, 'TABAC', '#ff3d5e', ta=.30); enseigne(1, 2.1, 3.0, 'KEBAB', '#ffb01f', vert=True, ta=.36); enseigne(-1, 4.6, 3.2, '+', '#2ee68a', 'croix'); enseigne(1, 6.0, 2.7, 'PIZZA', '#ff5a3d', ta=.34); enseigne(-1, 8.6, 3.6, 'HOTEL', '#38d0ff', vert=True, ta=.42); enseigne(1, 11, 3.2, 'BAR', '#c07bff', ta=.5); enseigne(-1, 14, 3.4, 'LAVERIE', '#ff6fc8', ta=.46)
    for c, y in ((-1, 2.6), (1, 4.6), (-1, 8), (1, 11), (-1, 16), (1, 21)): lampadaire(c, y)
    # bout de la rue
    for x, h, co in ((-5.5, 13, '#5a3cc4'), (-1.6, 16.5, '#6a45d6'), (2.8, 14, '#5236b4'), (6.8, 18, '#6a45d6')):
        boite(I, (x, 36, h / 2), (1.7, 1.4, h / 2), mat(co, .9, 0), b=.02, seg=1)
        for a in range(4):
            for b in range(int(h / .95) - 1):
                if rng.random() < .5: boite(I, (x - 1.2 + a * .8, 34.58, 1.2 + b * .95), (.2, .02, .26), mat(rng.choice(['#ffd76a', '#ffb347', '#ff9ad0']), .5, 0, emit=1.6), b=.1, seg=1)
    sup(I, (-7.6, 52, 35.5), (3.4,) * 3, mat('#fff1c4', .8, 0, emit=1.5)); etoiles_lune(50)
    if voitures:
        for n, l, r, e in (('car_hatchback', (1.36, 7.6, .02), 180, 3.4), ('car_taxi', (-1.38, 11.8, .02), 0, 3.4), ('car_stationwagon', (1.36, 15.5, .02), 180, 3.4)):
            gltf(n, l, r, e)
        gltf('firehydrant', (-1.98, .2, .13), 90, 3.0); gltf('trash_A', (2.15, .1, .13), 0, 3.0); gltf('bench', (2.2, 9.4, .13), -90, 3.2)
    if titre:
        n = mat('#2b0f63', .3, .8); m = mat('#ff2f86', .3, .8, emit=1.1 if titre == 'allume' else 0); al = titre == 'allume'
        for c in (-1, 1): tube(I, [(c * 2.6, ytitre, ztitre + 1.1), (c * 1.4, ytitre, ztitre + .72)], .02, n, res=3); 
        tube(I, [(-2.6, ytitre, ztitre + 1.0), (0, ytitre, ztitre + .66), (2.6, ytitre, ztitre + 1.0)], .025, n, res=3)
        mot(I, 'CAVALE', n, tt, .16, .10, (0, ytitre + .16, ztitre)); mot(I, 'CAVALE', m, tt, .10, .035, (0, ytitre, ztitre))
        mot(I, 'CAVALE', mat('#ffe07a', .4, 0, emit=4) if al else mat('#8a6a96', .3, .6), tt, .012, .004, (0, ytitre - .15, ztitre), font='trait')
        if al: lampe('AREA', (0, ytitre - .7, ztitre), 420, '#ff5fa2', (0, ytitre - 5, 0), 4.4, sy=.9)
    monde('#3a1f9e', .62); lampe('AREA', (0, -7, 6), 160, '#8f7bff', (0, 4, 1), 5)
