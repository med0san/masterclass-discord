from base import *
PEAU = ['#f2bd97', '#c9834f', '#8a5030', '#5b3420']
def dirv(a, b, cote): return Vector((cote * math.sin(R(b)), -math.sin(R(a)) * math.cos(R(b)), -math.cos(R(a)) * math.cos(R(b))))
POSES = {
  'icone':  dict(lean=0, twist=-10, head=(0, -12, 4), aL=(6, 16, 15), aR=(6, 16, 15), lL=(0, 6, 0), lR=(0, 6, 0), expr='sur'),
  'gagne':  dict(lean=-8, twist=8, bob=.34, head=(-14, 8, -6), aL=(168, 30, 12), aR=(160, 34, 20), lL=(42, 14, 78), lR=(-22, 16, 62), expr='rire', air=1),
  'pris':   dict(lean=4, twist=0, head=(10, 0, -9), aL=(96, 62, 82), aR=(96, 62, 82), lL=(26, 12, 48), lR=(14, 12, 34), expr='ko'),
  'pose-concierge': dict(lean=-2, twist=-16, head=(-4, -8, 8), aL=(20, 58, 52, 40), aR=(-22, 58, 6, -46), lL=(16, 16, 6), lR=(-8, 18, 4), expr='sur', heros=1),
  'pose-facteur': dict(lean=-4, twist=-18, head=(-8, -6, -7), aL=(120, 26, 50), aR=(-26, 26, 34), lL=(24, 12, 12), lR=(-20, 12, 14), expr='rire', heros=1),
  'pose-livreur': dict(lean=12, twist=-24, head=(-10, -4, 6), aL=(-46, 20, 88), aR=(66, 22, 84), lL=(62, 8, 74), lR=(-30, 8, 26), expr='sur', heros=1),
  'pose-electricien': dict(lean=-3, twist=-14, head=(-6, -12, 6), aL=(108, 30, 40), aR=(-22, 58, 6, -46), lL=(14, 20, 8), lR=(-8, 20, 6), expr='sur', heros=1),
  'pose-chat': dict(lean=26, twist=-20, head=(-20, -10, 10), aL=(74, 34, 62), aR=(-54, 38, 40), lL=(74, 20, 96), lR=(-6, 26, 58), expr='sur', heros=1),
  'pose-mamie': dict(lean=6, twist=-14, head=(-4, -10, -8), aL=(70, 22, 82), aR=(-22, 58, 6, -46), lL=(14, 12, 10), lR=(-8, 14, 6), expr='rire', heros=1),
}
def course(t, expr='sur'):
    """cycle de course, t de 0 à 1"""
    s = math.sin(2 * math.pi * t); c = math.cos(2 * math.pi * t); g = lambda x: max(0, x)
    return dict(lean=20, twist=12 * s, bob=.02 + .09 * abs(math.sin(2 * math.pi * t + .9)), air=1, head=(-12, -8 * s, 2 * c), aL=(-52 * s, 16, 92), aR=(52 * s, 16, 92), lL=(56 * s + 8, 5, 18 + 78 * g(-c)), lR=(-56 * s + 8, 5, 18 + 78 * g(c)), expr=expr)
def visage(H, sx, sy, sz, e, peau, iris, expr, sourcil, iris2=None, bouche=True, paup=None, cils=False, rose=None):
    p = mat(peau, .5, .15, sss=.18); blanc = mat('#ffffff', .12, .8); noir = mat('#0b0714', .08, 1)
    def surf(x, z): k = 2 / e; v = 1 - abs(x / sx) ** k - abs(z / sz) ** k; return -sy * max(v, 0) ** (1 / k)
    ouv = {'sur': 24, 'rire': 40, 'ko': 52, 'peur': 56}[expr] if paup is None or expr in ('ko', 'peur', 'rire') else paup
    for c in (-1, 1):
        x, z, r = c * .158, .035, .122; y = surf(x, z) + .062; sup(H, (x, y, z), (r, r, r * 1.08), blanc)
        d = .03 if expr != 'ko' else 0; o = Vector((c * -.012 + d * .4, -r * .80, .0 if expr != 'ko' else .03)); sup(H, Vector((x, y, z)) + o, (r * .58, r * .34, r * .62), mat(iris, .1, 1)); sup(H, Vector((x, y - r * .22, z)) + o, (r * .33, r * .2, r * .38), noir); sup(H, Vector((x + .026, y - r * .42, z + .036)) + o, (r * .15, r * .1, r * .16), mat('#ffffff', .1, 0, emit=3)); sup(H, Vector((x - .02, y - r * .41, z - .03)) + o, (r * .07, r * .06, r * .07), mat('#ffffff', .1, 0, emit=2))
        coque(H, (x, y, z), (r * 1.06, r * 1.06, r * 1.13), p, tilt=-ouv + 24, ep=.10, coupe=.0, roll=c * (-9 if expr == 'sur' else 6))
        if cils: tube(H, [(x + c * .06, y - .11, z + .075), (x + c * .125, y - .075, z + .105), (x + c * .165, y - .05, z + .15)], [.012, .011, .003], noir)
        a, b = {'sur': (.0, .035), 'rire': (.06, .05), 'ko': (.09, .03), 'peur': (.1, .02)}[expr]; hz = z + .175 + a; m = mat(sourcil, .6, .1)
        if expr == 'ko': pts = [(x - c * .085, hz + .03), (x, hz + .035), (x + c * .1, hz - .03)]
        else: pts = [(x - c * .09, hz - b * 1.0), (x, hz + .025), (x + c * .105, hz + .0)]
        tube(H, [(px, surf(px, pz) - .03, pz) for px, pz in pts], [.026, .032, .014], m)
        if rose: sup(H, (c * .255, surf(c * .255, -.12) + .012, -.12), (.062, .03, .04), mat(rose, .6, 0, sss=.2))
        sup(H, (c * (sx - .005), .02, -.02), (.05, .08, .1), p); 
    sup(H, (0, surf(0, -.07) - .012, -.075), (.058, .058, .048), p)
    if bouche:
        sombre = mat('#4a0d1c', .5, .3); L = lambda x, z, d=.004: (x, surf(x, z) - d, z)
        if expr == 'rire':
            y = surf(0, -.2); sup(H, (0, y + .035, -.16), (.155, .07, .15), sombre, keep=lambda x, y, z: z < .05); sup(H, (0, y + .018, -.168), (.135, .07, .04), blanc, e=.7, keep=lambda x, y, z: z < .6); sup(H, (0, y + .02, -.262), (.08, .055, .045), mat('#e0506a', .4, .5))
        elif expr == 'ko': sup(H, (0, surf(0, -.2) + .012, -.2), (.055, .035, .07), sombre)
        else: tube(H, [L(-.085, -.195), L(.0, -.215), L(.085, -.19), L(.125, -.155)], [.012, .016, .015, .008], sombre)
    return surf
def corps(k, pose, M0=Matrix()):
    P = (POSES.get(pose) or POSES[f'{pose}-{k}']) if isinstance(pose, str) else pose; V = PERSO[k]
    bas = min((-.2 * math.cos(R(l[0])) * math.cos(R(l[1])) - .2 * math.cos(R(l[0] - l[2])) * math.cos(R(l[1] * .5))) for l in (P['lL'], P['lR'])); P = {**P, 'bob': P.get('bob', 0) * (1 if P.get('air') else 0) + (-.4 - bas)}; peau = mat(V['peau'], .5, .15, sss=.18); hb = mat(V['haut'], .62, .12, sheen=.35); hb2 = mat(V['haut2'], .6, .15, sheen=.2); pa = mat(V['bas'], .7, .08, sheen=.25); ch = mat(V['pied'], .3, .7); sem = mat('#f4f1ff', .35, .4); main = mat(V.get('gant', V['peau']), .4, .4, sss=0 if 'gant' in V else .18)
    B = M0 @ TR((0, 0, .50 + P['bob'])); T = B @ TR(rot=(P['lean'], 0, P['twist'])); H = T @ TR((0, -.015, .925)) @ TR(rot=(P['head'][0] - P['lean'] * .5, P['head'][2], P['head'][1])) 
    # jambes
    for c, l in ((-1, P['lL']), (1, P['lR'])):
        h = B @ Vector((c * .125, 0, .0)); d1 = dirv(l[0], l[1], c); g = h + (M0.to_3x3() @ d1) * .2; d2 = dirv(l[0] - l[2], l[1] * .5, c); a = g + (M0.to_3x3() @ d2) * .2; tube(Matrix(), [h, g, a], [.132, .118, .106], pa); tore(Matrix(), a + (M0.to_3x3() @ d2) * .0, .1, .026, pa, rot=(0, 0, 0))
        F = M0 @ Matrix.Translation(M0.inverted() @ a) @ TR(rot=(-(l[0] - l[2]) * .8, 0, c * 8)); sup(F, (0, -.055, -.085), (.105, .175, .092), ch, e=.72); boite(F, (0, -.055, -.155), (.108, .182, .028), sem, b=.45); sup(F, (0, -.18, -.075), (.07, .055, .055), sem, e=.8); tube(F, [(-.05, -.13, .0), (.05, -.13, .0)], .013, sem); tube(F, [(-.05, -.09, .02), (.05, -.09, .02)], .013, sem)
    # buste
    tour(T, [(.10, -.09), (.235, -.075), (.275, -.02), (.285, .06), (.272, .18), (.248, .32), (.215, .42), (.16, .49), (.10, .525)], hb); tore(T, (0, 0, -.045), .262, .034, hb2, sc=(1, .84, 1)); sup(T, (0, 0, .48), (.13, .12, .1), peau)
    # bras
    mains = []
    for c, l in ((-1, P['aL']), (1, P['aR'])):
        s = Vector((c * .232, 0, .375)); d1 = dirv(l[0], l[1], c); co = s + d1 * .21; d2 = dirv(l[0] + l[2], l[3] if len(l) > 3 else l[1] * (.55 if l[2] > 60 else .9), c); w = co + d2 * .175; tube(T, [s, co, w], [.102, .092, .088], hb); tore(T, w, .078, .024, hb2, rot=(d2.to_track_quat('Z', 'Y').to_euler().x * 57.3, d2.to_track_quat('Z', 'Y').to_euler().y * 57.3, d2.to_track_quat('Z', 'Y').to_euler().z * 57.3)); m = w + d2 * .085
        Q = T @ Matrix.Translation(m) @ d2.to_track_quat('Z', 'Y').to_matrix().to_4x4(); sup(Q, (0, 0, .02), (.088, .076, .095), main, e=.86); tube(Q, [(c * -.05, -.05, -.01), (c * -.085, -.07, .05)], [.034, .03], main); mains.append(Q)
    return P, V, T, H, B, mains
SX, SY, SZ, E = .415, .385, .405, .80
def tete(H, V): sup(H, (0, 0, 0), (SX, SY, SZ), mat(V['peau'], .5, .15, sss=.18), e=E, nu=72, nv=40)
def capuche(T, col): tore(T, (0, .03, .47), .165, .075, mat(col, .7, .05, sheen=.4), rot=(8, 0, 0), sc=(1.15, 1, .9))

def concierge(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#3f8f5f', P['expr'], '#8e2413', paup=14, cils=True, rose='#ee8f7a'); r = mat('#d8391f', .38, .5)
    coque(H, (0, .015, .02), (SX * 1.04, SY * 1.08, SZ * 1.05), r, tilt=-34, ep=.06, e=.84); sup(H, (0, .05, .56), (.2, .19, .18), r); 
    for i in range(5): a = i * 1.257; tube(H, [(math.cos(a) * .19, .05 + math.sin(a) * .18, .5), (math.cos(a + .9) * .15, .05 + math.sin(a + .9) * .14, .66), (math.cos(a + 1.8) * .04, .05, .73)], [.045, .05, .02], r)
    tore(H, (0, .03, .39), .2, .042, mat('#ffcb2e', .5, .3), rot=(-6, 0, 0)); 
    for c in (-1, 1): tube(H, [(c * .33, -.2, .27), (c * .41, -.17, .08), (c * .385, -.19, -.12)], [.05, .035, .008], r); tore(H, (c * .435, -.01, -.19), .07, .016, mat('#ffcf4a', .2, 1, metal=1), rot=(90, 0, 78))
    ap = mat('#ff5fa2', .6, .15, sheen=.3); tour(T, [(.10, -.10), (.246, -.085), (.29, -.02), (.298, .06), (.285, .18), (.262, .3), (.25, .34)], ap, sy=.86); tube(T, [(-.15, -.15, .34), (-.14, -.08, .49)], .025, ap); tube(T, [(.15, -.15, .34), (.14, -.08, .49)], .025, ap); boite(T, (0, -.247, .08), (.12, .018, .07), mat('#ffd9e8', .6, .1), b=.5)
    tore(T, (.24, -.14, -.04), .055, .012, mat('#d6dcef', .2, 1, metal=1), rot=(80, 0, 30))
    for i in range(3): boite(T, (.24 + i * .02 - .02, -.17, -.13), (.013, .006, .045), mat(['#ffcf4a', '#d6dcef', '#ff9d5c'][i], .2, .8, metal=1), rot=(0, (i - 1) * 16, 0), b=.4)
    if P.get('heros'):
        Q = M[0]; W = mat('#c98a4b', .5, .3); tube(Q, [(0, 0, 0), (0, 0, 0)], .01, W); p = (Q @ Vector((0, 0, .02))); G = TR((p.x, p.y, 0), (0, 5, -18)); bz = -.08; tube(G, [(0, 0, bz + .3), (0, 0, bz + 1.62)], .028, W); boite(G, (0, 0, bz + .27), (.18, .055, .05), mat('#2ad7c0', .35, .6), b=.5); 
        for i in range(9): tube(G, [(-.14 + i * .035, .012 * (-1) ** i, bz + .25), (-.19 + i * .0475, .03 * (-1) ** i, bz + .02)], [.024, .018], mat('#ffd76a', .7, .1))
def facteur(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#5a3216', P['expr'], '#17101c', paup=20); n = mat('#17101c', .4, .5); j = mat('#ffd21f', .45, .4); bl = mat('#1d2f9c', .35, .6)
    coque(H, (0, .02, -.02), (SX * 1.03, SY * 1.06, SZ * 1.0), n, tilt=-42, ep=.045, e=.84)
    for c in (-1, 1): tube(H, [(0, s(0, -.135) - .035, -.128), (c * .09, s(.09, -.14) - .04, -.13), (c * .19, s(.19, -.12) - .02, -.11), (c * .235, s(.235, -.08) - .03, -.045)], [.03, .044, .03, .008], n)
    coque(H, (0, .0, .13), (SX * 1.10, SY * 1.13, .36), j, tilt=-7, ep=.05, e=.8); tore(H, (0, .0, .145), .405, .034, bl, rot=(-7, 0, 0), sc=(1.02, 1.0, 1.2)); sup(H, (0, -.42, .13), (.30, .24, .035), bl, rot=(9, 0, 0), e=.9); boite(H, (0, -.455, .28), (.095, .02, .062), bl, rot=(-18, 0, 0), b=.5); tube(H, [(-.05, -.49, .3), (0, -.492, .265), (.05, -.49, .3)], .011, mat('#ffffff', .3, .3))
    tore(T, (0, 0, .2), .256, .032, bl, sc=(1.02, .87, 1.1)); capuche(T, '#1d2f9c'); br = mat('#a5562a', .45, .5); tube(T, [(-.2, -.1, .43), (.05, -.27, .22), (.27, -.12, .02)], .026, br); tube(T, [(-.2, -.1, .43), (0, .2, .32), (.27, .1, .05)], .026, br); Z = T @ TR((.335, .0, -.06), (0, 8, 8)); boite(Z, (0, 0, 0), (.085, .2, .15), br, b=.4); boite(Z, (.045, -.02, .05), (.06, .205, .1), mat('#c06a37', .45, .5), b=.4)
    for i in range(3): boite(Z, (-.01, -.09 + i * .08, .17), (.05, .055, .07), mat(['#ffffff', '#ffe6f0', '#dff3ff'][i], .7, 0), rot=((i - 1) * 14, 0, 0), b=.08)
    if P.get('heros'): G = Matrix.Translation(M[0] @ Vector((0, 0, .16))) @ TR(rot=(10, -14, -10)); boite(G, (0, 0, .03), (.17, .014, .115), mat('#ffffff', .6, .1), b=.1); tube(G, [(-.16, -.02, .135), (0, -.024, .02), (.16, -.02, .135)], .008, mat('#b9c2ee', .5, .1)); sup(G, (0, -.03, .025), (.038, .012, .038), mat('#ff3d6e', .3, .8))
def livreur(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#6b4320', P['expr'], '#1b1220', paup=26); t = mat('#12cdb4', .18, 1); b = mat('#ffffff', .2, 1); n = mat('#1b1430', .15, 1)
    coque(H, (0, .03, .015), (SX * 1.16, SY * 1.22, SZ * 1.16), t, tilt=-16, ep=.06, e=.88, coupe=-.12); 
    for c in (-1, 1): sup(H, (c * .47, .03, .02), (.045, .1, .1), n); tube(H, [(c * .44, -.02, -.06), (c * .33, -.13, -.33), (0, -.2, -.42)], .022, n)
    for x in (-.075, .075): tube(H, [(x, -.41, .245), (x, -.25, .425), (x, .02, .53), (x, .33, .42)], .021, b)
    coque(H, (0, .0, .1), (SX * 1.2, SY * 1.27, SZ * 1.05), mat('#ff3d9a', .08, 1, alpha=.72), tilt=22, ep=.03, e=.88, coupe=.55)
    capuche(T, '#ff8a1f'); tube(T, [(-.055, -.2, .42), (-.06, -.255, .26)], .013, b); tube(T, [(.055, -.2, .42), (.06, -.255, .28)], .013, b); boite(T, (0, -.235, .06), (.13, .03, .065), mat('#ff9d3a', .65, .1, sheen=.3), b=.5)
    Z = T @ TR((0, .40, .24), (0, 0, 0)); boite(Z, (0, 0, 0), (.32, .2, .32), t, b=.18); boite(Z, (0, 0, .30), (.325, .205, .03), n, b=.4); boite(Z, (0, 0, -.27), (.325, .205, .025), n, b=.4); texte(Z, 'GO', b, .26, .012, .006, loc=(0, .21, 0), rot=(90, 0, 180))
    for c in (-1, 1): tube(T, [(c * .15, .16, .5), (c * .19, -.12, .43), (c * .2, -.2, .22), (c * .23, .1, .02)], .03, n)
def electricien(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#3a2012', P['expr'], '#120b12', paup=30); n = mat('#120b12', .55, .25); o = mat('#ff7a1a', .22, .9); gr = mat('#eef2ff', .15, .6, metal=.6)
    coque(H, (0, .02, -.02), (SX * 1.02, SY * 1.05, SZ * 1.0), n, tilt=-40, ep=.035, e=.84); sup(H, (0, -.015, -.045), (SX * 1.03, SY * 1.035, SZ * .99), n, e=.8, nu=120, nv=90, keep=lambda x, y, z: z < -.60 + .55 * abs(x) ** 3); 
    coque(H, (0, .01, .14), (SX * 1.12, SY * 1.17, .37), o, tilt=-4, ep=.05, e=.88); sup(H, (0, -.05, .15), (.50, .50, .034), o, rot=(-3, 0, 0), e=.95); 
    for x in (-.13, 0, .13): tube(H, [(x, -.42, .27), (x, -.28, .43), (x, .02, .53 - abs(x) * .25), (x, .34, .38)], .028, o)
    sup(H, (0, -.475, .30), (.085, .07, .085), mat('#26203c', .2, .9)); sup(H, (0, -.53, .30), (.066, .03, .066), mat('#fff3c4', .1, 0, emit=3.5))
    for z in (.06, .25): tore(T, (0, 0, z), .272 if z < .2 else .256, .024, gr, sc=(1.01, .86, 1.3))
    for c in (-1, 1): tube(T, [(c * .13, -.215, .04), (c * .125, -.205, .25), (c * .12, -.1, .49)], .026, gr)
    tube(T, [(0, -.24, -.03), (0, -.225, .3), (0, -.13, .46)], .010, mat('#26203c', .3, .6)); ce = mat('#7a3f1d', .45, .5); tore(T, (0, 0, -.085), .262, .032, ce, sc=(1, .86, 1.1)); boite(T, (-.24, -.12, -.12), (.055, .05, .075), ce, rot=(0, 0, 30), b=.4); tube(T, [(-.25, -.13, -.05), (-.255, -.135, .05)], .02, mat('#ff3d6e', .3, .8)); tube(T, [(-.215, -.15, -.05), (-.21, -.16, .03)], .016, mat('#ffd21f', .3, .8))
    if P.get('heros'): Q = M[0]; sup(Q, (0, -.01, .235), (.105, .105, .12), mat('#ffe27a', .05, 1, emit=2.2)); tube(Q, [(0, 0, .07), (0, 0, .15)], .048, gr)
def chat(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#d8f22c', P['expr'], '#140d20', bouche=False, paup=6); n = mat('#241a45', .6, .15, sheen=.5); v = mat('#ff4fb0', .55, .2); cy = mat('#8a5bff', .4, .4)
    coque(H, (0, .045, .03), (SX * 1.13, SY * 1.17, SZ * 1.13), n, tilt=-30, ep=.06, e=.86, coupe=-.16); tore(H, (0, -.17, .02), .385, .042, cy, rot=(62, 0, 0), sc=(1.12, 1.18, 1))
    for c in (-1, 1): 
        for m, k, dy in ((n, 1, 0), (v, .66, -.052)):
            bm = bmesh.new(); bmesh.ops.create_cone(bm, segments=40, radius1=1, radius2=.10, depth=2, cap_ends=True); bmesh.ops.subdivide_edges(bm, edges=[x for x in bm.edges if abs(x.verts[0].co.z - x.verts[1].co.z) > 1], cuts=6)
            for w in bm.verts: q = (w.co.z + 1) / 2; f = (1 - q) ** .72 + .06; r = math.hypot(w.co.x, w.co.y) or 1; w.co.x, w.co.y = w.co.x / r * f, w.co.y / r * f
            me = bpy.data.meshes.new('o'); bm.to_mesh(me); bm.free(); obj(me, H @ TR((c * .29, .02 + dy, .50), (-6, c * 17, 0), (.185 * k, .085, .205 * k)), m)
    sup(H, (0, -.012, -.04), (SX * 1.035, SY * 1.05, SZ * .98), mat('#5a2fd6', .6, .15, sheen=.4), e=.8, nu=72, nv=40, keep=lambda x, y, z: -.98 < z < -.19 and y < .25)
    sup(H, (0, -.415, -.12), (.05, .03, .034), v)
    for c in (-1, 1):
        for i in (0, 1, 2): z = -.13 - i * .05; tube(H, [(c * .13, s(.13, z) - .03, z - .01), (c * .24, s(.24, z) - .035, z + .012 - i * .012), (c * .33, s(.33, z) - .02, z + .03 - i * .03)], [.010, .010, .004], mat('#ffffff', .3, .3, emit=.4))
    capuche(T, '#241a45'); tube(T, [(-.055, -.2, .42), (-.06, -.255, .24)], .013, cy); tube(T, [(.055, -.2, .42), (.06, -.255, .27)], .013, cy); boite(T, (0, -.235, .06), (.13, .03, .065), mat('#33275e', .65, .1, sheen=.4), b=.5)
    tube(T, [(0, .22, -.02), (.12, .42, -.06), (.36, .5, .12), (.42, .46, .42), (.32, .44, .58)], [.05, .055, .055, .055, .045], n); sup(T, (.32, .44, .6), (.055, .055, .06), cy)
def mamie(P, V, T, H, B, M):
    tete(H, V); s = visage(H, SX, SY, SZ, E, V['peau'], '#3aa0e8', P['expr'], '#c9bfe8', paup=22, cils=True, rose='#ff8fa0'); g = mat('#e6dcff', .5, .35); random.seed(4)
    coque(H, (0, .04, .0), (SX * 1.02, SY * 1.05, SZ * 1.03), g, tilt=-36, ep=.05, e=.86)
    for i in range(46):
        a = random.uniform(-.25, math.pi + .25); el = random.uniform(.12, 1.5); y = math.sin(a) * math.cos(el); x = math.cos(a) * math.cos(el); z = math.sin(el)
        if y < -.1 and z < .62: continue
        q = random.uniform(.085, .125); sup(H, (x * .44, .03 + y * .43, .02 + z * .44), (q, q, q), g, nu=20, nv=12)
    for x in (-.24, -.08, .08, .24): sup(H, (x, -.245 - (.06 if abs(x) < .1 else 0), .385 - abs(x) * .22), (.105, .1, .1), g, nu=24, nv=14)
    ro = mat('#ff2f7e', .15, 1); 
    for c in (-1, 1): tore(H, (c * .168, -.455, .03), .142, .024, ro, rot=(90, 0, c * 7)); tube(H, [(c * .305, -.42, .06), (c * .42, -.1, .05)], .018, ro)
    tube(H, [(-.03, -.475, .045), (.03, -.475, .045)], .02, ro)
    for i in range(15): a = -math.pi * (i + .5) / 15; sup(T, (math.cos(a) * .19, math.sin(a) * .17 - .02, .445 + math.sin(a) * .035), (.031,) * 3, mat('#fff6e6', .12, 1), nu=18, nv=10)
    f = mat('#ffcb2e', .6, .15, sheen=.4); tour(T, [(.262, .20), (.285, .23), (.278, .31), (.245, .40), (.19, .455)], f, sy=.88); 
    for i in range(16): a = i * .3927 + .2; sup(T, (math.cos(a) * .272, math.sin(a) * .24, .3 + .045 * math.sin(i * 2.1)), (.024, .024, .018), mat('#5b2a12', .6, .1), nu=12, nv=8)
    tube(T, [(-.03, -.235, .27), (-.09, -.29, .1)], [.055, .06], f); tube(T, [(.02, -.235, .27), (.07, -.285, .14)], [.055, .06], f); sup(T, (0, -.24, .29), (.06, .045, .05), f)
    if P.get('heros'): 
        Q = Matrix.Translation(M[0] @ Vector((0, -.02, .05))) @ TR(rot=(0, 0, -16)); n = mat('#26203c', .2, .9)
        for c in (-1, 1): tube(Q, [(c * .075, -.12, .09), (c * .06, .09, .09)], [.082, .055], n); sup(Q, (c * .075, -.185, .09), (.07, .022, .07), mat('#49e0ff', .05, 1, emit=.6))
        tube(Q, [(-.05, 0, .1), (.05, 0, .1)], .03, n)
PERSO = {
  'concierge': dict(peau='#f0b28d', haut='#6a35d9', haut2='#4c1fb0', bas='#2b2170', pied='#ff5fa2', gant='#ffcb2e', f=concierge, acc='#ff5fa2'),
  'facteur': dict(peau='#8f5533', haut='#ffd21f', haut2='#1d2f9c', bas='#1d2f9c', pied='#ff5a36', f=facteur, acc='#ffd21f'),
  'livreur': dict(peau='#cf8c58', haut='#ff8a1f', haut2='#e06a00', bas='#2a2a55', pied='#12cdb4', f=livreur, acc='#12e0c4'),
  'electricien': dict(peau='#6a3d25', haut='#ff7a1a', haut2='#e05c00', bas='#2f4a8f', pied='#ffcb2e', gant='#39406b', f=electricien, acc='#ff8a2a'),
  'chat': dict(peau='#d79a6b', haut='#241a45', haut2='#8a5bff', bas='#171030', pied='#a06bff', gant='#171030', f=chat, acc='#a06bff'),
  'mamie': dict(peau='#f6c3a6', haut='#ff3f8e', haut2='#d81c6c', bas='#5747c9', pied='#49c9ff', f=mamie, acc='#ff3f8e'),
}
def construire(k, pose, M0=Matrix()): r = corps(k, pose, M0); PERSO[k]['f'](*r); return r
def studio(acc, icone=False):
    monde('#7a6bd8', .55); lampe('AREA', (-2.2, -3.2, 3.4), 210, '#fff0d8', (0, 0, 1), 1.6); lampe('AREA', (2.6, 1.8, 2.6), 420, acc, (0, 0, 1.1), 1.0); lampe('AREA', (-2.6, 1.6, 1.8), 260, '#5b7bff', (0, 0, 1.1), 1.2); lampe('AREA', (1.8, -2.6, .5), 45, '#ff9ad0', (0, 0, 1), 2)
