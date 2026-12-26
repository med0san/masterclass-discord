import time, os; from rue3d import *
for mode in ('allume', 'eteint'):
    f = f'out/f-rue-{mode}.png'
    if os.path.exists(f): continue
    t = time.time(); raz(); rue(titre=mode); camera((0, -6.2, 1.75), (0, 6, 3.35), 24, dof=10, f=7)
    s = bpy.context.scene
    if mode == 'eteint': s.render.use_border = True; s.render.use_crop_to_border = False; s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = 0, 1, .52, .86
    rendre(f, 864, 1872, 56 if mode == 'allume' else 36, alpha=False); print('TEMPS', mode, round(time.time() - t, 1), flush=True)
