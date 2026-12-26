# image large : la bande en pleine course dans la rue
import sys, time; from rue3d import *
W, H, spp = map(int, sys.argv[1:4]); t = time.time(); raz(); rue(titre='allume', ytitre=5.2, ztitre=4.75, tt=1.12)
L = [('chat', (.05, -1.75), 4, .13, 'sur'), ('livreur', (1.28, -.75), -6, .62, 'peur'), ('mamie', (-1.22, -.95), 8, .38, 'rire'), ('concierge', (.72, .75), 0, .87, 'sur'), ('electricien', (-.60, .55), 4, .3, 'sur'), ('facteur', (2.1, .9), -10, .7, 'rire')]
for k, (x, y), r, ph, ex in L: construire(k, course(ph, ex), TR((x, y, .1), (0, 0, r), .98))
lampe('AREA', (-2.4, -6.0, 4.0), 640, '#ffd9a8', (0, 1, 1), 1.6); lampe('AREA', (3.4, -3.6, 1.6), 150, '#ff5fb0', (0, 1, 1), 1.6); lampe('AREA', (0, 5.0, 3.6), 300, '#6f8bff', (0, 0, 1), 3)
camera((.25, -6.9, .95), (.25, 3, 2.35), 29, roll=-3, dof=5.6, f=5); rendre(sys.argv[4] if len(sys.argv) > 4 else 'out/cle.png', W, H, spp, alpha=False); print('TEMPS', round(time.time() - t, 1))
