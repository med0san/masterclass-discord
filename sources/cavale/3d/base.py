import bpy, bmesh, math, random
from mathutils import Vector, Matrix, Euler
R = math.radians
def raz():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); POLICE.clear()
MATS = {}
def hexa(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]; return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)
def mat(col, rough=.42, coat=.35, emit=0, sss=0, metal=0, sheen=0, alpha=1, trans=0):
    k = (col, rough, coat, emit, sss, metal, sheen, alpha, trans)
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(col); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); i = b.inputs; c = hexa(col)
    i['Base Color'].default_value = c; i['Roughness'].default_value = rough; i['Coat Weight'].default_value = coat; i['Coat Roughness'].default_value = .18; i['Metallic'].default_value = metal
    if emit: i['Emission Color'].default_value = c; i['Emission Strength'].default_value = emit
    if sss: i['Subsurface Weight'].default_value = sss; i['Subsurface Radius'].default_value = (.09, .035, .018)
    if sheen: i['Sheen Weight'].default_value = sheen; i['Sheen Roughness'].default_value = .4
    if trans: i['Transmission Weight'].default_value = trans
    i['Alpha'].default_value = alpha
    MATS[k] = m; return m
def obj(me, M, m, smooth=True):
    o = bpy.data.objects.new('o', me); bpy.context.scene.collection.objects.link(o); o.matrix_world = M
    if m: me.materials.append(m)
    if smooth and hasattr(me, 'polygons'):
        for p in me.polygons: p.use_smooth = True
    return o
def TR(loc=(0, 0, 0), rot=(0, 0, 0), sc=(1, 1, 1)):
    if isinstance(sc, (int, float)): sc = (sc,) * 3
    return Matrix.LocRotScale(Vector(loc), Euler([R(a) for a in rot]), Vector(sc))
def _pw(v, e): return math.copysign(abs(v) ** e, v)
def sup(M, loc, sc, m, rot=(0, 0, 0), e=1.0, nu=40, nv=22, keep=None):
    """super-ellipsoïde : e=1 sphère, e plus petit = plus carré. keep(x,y,z)->bool pour découper"""
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=nu, v_segments=nv, radius=1)
    for v in bm.verts:
        th = math.atan2(v.co.y, v.co.x); ph = math.asin(max(-1, min(1, v.co.z))); cp = _pw(math.cos(ph), e); v.co = (cp * _pw(math.cos(th), e), cp * _pw(math.sin(th), e), _pw(math.sin(ph), e))
    if keep: bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(*v.co)], context='VERTS')
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); return obj(me, M @ TR(loc, rot, sc), m)
def coque(M, loc, sc, m, tilt=0, ep=.05, e=1.0, coupe=0.0, roll=0):
    """calotte épaisse (cheveux, casque, paupière) : demi-sphère z>coupe, inclinée"""
    o = sup(M, loc, sc, m, (tilt, roll, 0), e, 56, 32, lambda x, y, z: z > coupe - .02); s = o.modifiers.new('e', 'SOLIDIFY'); s.thickness = ep; s.offset = 1; s.use_rim = True; b = o.modifiers.new('b', 'BEVEL'); b.width = ep * .35; b.segments = 3; b.limit_method = 'ANGLE'; return o
def boite(M, loc, sc, m, rot=(0, 0, 0), b=.25, seg=6):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2); me = bpy.data.meshes.new('b'); 
    for v in bm.verts: v.co = Vector((v.co.x * sc[0], v.co.y * sc[1], v.co.z * sc[2]))
    bm.to_mesh(me); bm.free(); o = obj(me, M @ TR(loc, rot), m); d = o.modifiers.new('b', 'BEVEL'); d.width = min(sc) * b * 2; d.segments = seg; return o
def tube(M, pts, r, m, res=8, fin=True, cyc=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = res; cu.resolution_u = 10; cu.use_fill_caps = True; pts = [Vector(p) for p in pts]; rs = r if isinstance(r, (list, tuple)) else [r] * len(pts)
    if len(pts) == 2: pts = [pts[0], pts[0].lerp(pts[1], .5), pts[1]]; rs = [rs[0], (rs[0] + rs[-1]) / 2, rs[-1]]
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = cyc
    for bp, p, q in zip(s.bezier_points, pts, rs): bp.co = p; bp.radius = q; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); o.matrix_world = M; cu.materials.append(m)
    if fin and not cyc: sup(M, pts[0], (rs[0],) * 3, m, nu=24, nv=14); sup(M, pts[-1], (rs[-1],) * 3, m, nu=24, nv=14)
    return o
def tore(M, loc, R1, r, m, rot=(0, 0, 0), sc=(1, 1, 1)):
    bm = bmesh.new(); n, k = 56, 16; g = [[bm.verts.new(((R1 + r * math.cos(2 * math.pi * j / k)) * math.cos(2 * math.pi * i / n), (R1 + r * math.cos(2 * math.pi * j / k)) * math.sin(2 * math.pi * i / n), r * math.sin(2 * math.pi * j / k))) for j in range(k)] for i in range(n)]
    for i in range(n):
        for j in range(k): bm.faces.new((g[i][j], g[(i + 1) % n][j], g[(i + 1) % n][(j + 1) % k], g[i][(j + 1) % k]))
    me = bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); return obj(me, M @ TR(loc, rot, sc), m)
def tour(M, prof, m, sy=.84, n=56, sub=2):
    """solide de révolution à partir d'un profil (rayon, hauteur)"""
    bm = bmesh.new(); g = [[bm.verts.new((r * math.cos(2 * math.pi * i / n), sy * r * math.sin(2 * math.pi * i / n), z)) for i in range(n)] for r, z in prof]
    for a, b in zip(g, g[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(list(reversed(g[0]))); bm.faces.new(g[-1]); me = bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); return obj(me, M, m)
POLICE = {}
def texte(M, t, m, taille=1, ep=.05, bev=.008, font='/home/claude/art/bungee.ttf', loc=(0, 0, 0), rot=(90, 0, 0), sp=1.0):
    if font not in POLICE or POLICE[font].name not in bpy.data.fonts: POLICE[font] = bpy.data.fonts.load(font)
    c = bpy.data.curves.new('x', 'FONT'); c.body = t; c.font = POLICE[font]; c.size = taille * 2.08; c.extrude = ep; c.bevel_depth = bev; c.bevel_resolution = 3; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.space_character = sp
    o = bpy.data.objects.new('x', c); bpy.context.scene.collection.objects.link(o); o.matrix_world = M @ TR(loc, rot); c.materials.append(m); return o
def lampe(kind, loc, energie, col, cible=(0, 0, 1), taille=1, spot=60, sy=None):
    l = bpy.data.lights.new('l', kind); l.energy = energie; l.color = hexa(col)[:3]
    if kind == 'AREA': l.size = taille; 
    if kind == 'AREA' and sy: l.shape = 'RECTANGLE'; l.size_y = sy
    if kind == 'SPOT': l.spot_size = R(spot); l.spot_blend = .6; l.shadow_soft_size = taille
    if kind == 'POINT': l.shadow_soft_size = taille
    o = bpy.data.objects.new('l', l); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(cible) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def camera(loc, cible, mm=70, roll=0, dof=None, f=2.8):
    c = bpy.data.cameras.new('c'); c.lens = mm; o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = ((Vector(cible) - Vector(loc)).to_track_quat('-Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(R(roll), 4, 'Z')).to_euler()
    if dof: c.dof.use_dof = True; c.dof.focus_distance = dof; c.dof.aperture_fstop = f
    bpy.context.scene.camera = o; return o
def monde(col, force=.4):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = hexa(col); b.inputs[1].default_value = force
def rendre(f, w, h, spp=64, alpha=True, expo=0, vue='Khronos PBR Neutral', look='None'):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 4; c.sample_clamp_indirect = 6; c.caustics_reflective = c.caustics_refractive = False
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.film_transparent = alpha; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA' if alpha else 'RGB'; s.view_settings.view_transform = vue
    try: s.view_settings.look = look
    except TypeError: pass
    s.view_settings.exposure = expo; s.render.use_persistent_data = False; s.render.filepath = f; bpy.ops.render.render(write_still=True)
