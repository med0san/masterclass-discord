import sys, time, os; from persos3d import *
os.makedirs('out/course', exist_ok=True); K = list(PERSO); quoi = sys.argv[1]
def fait(f): return os.path.exists(f)
for k in K:
    for pose, W, H, spp in (('icone', 320, 320, 64), ('pose', 720, 900, 72), ('gagne', 600, 800, 56), ('pris', 600, 760, 56)):
        f = f'out/f-{k}-{pose}.png'
        if quoi != 'poses' or fait(f): continue
        raz(); construire(k, pose); studio(PERSO[k]['acc'])
        if pose == 'icone': camera((-.35, -5.2, 1.5), (0, 0, 1.44), 112)
        elif pose == 'pose': camera((-.5, -6.6, .72), (0, 0, .98), 84)
        elif pose == 'gagne': camera((-.3, -6.6, .6), (0, 0, 1.32), 74)
        else: camera((-.3, -6.6, .9), (0, 0, .92), 80)
        rendre(f, W, H, spp); print(f, flush=True)
    if quoi == 'course':
        for i in range(12):
            f = f'out/course/{k}-{i:02d}.png'
            if fait(f): continue
            raz(); construire(k, course(i / 12, 'peur' if k in ('chat', 'livreur') else 'sur'), TR(rot=(0, 0, 62))); studio(PERSO[k]['acc']); camera((0, -7, .95), (0, 0, .98), 84); rendre(f, 300, 330, 28)
        print('course', k, flush=True)
print('FINI', flush=True)
