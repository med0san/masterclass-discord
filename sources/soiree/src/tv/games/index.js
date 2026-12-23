import soleil from './soleil.js'; import qui from './qui.js'; import arene from './arene.js'; import vannes from './vannes.js'; import fromage from './fromage.js'; import faussaire from './faussaire.js'; import fils from './fils.js'; import dossiers from './dossiers.js';
import { DEFIS } from './defis.js'; import { TABLE } from './table.js'; import { GROUPE } from './groupe.js';
export const BASE = [soleil, qui, arene, vannes, fils, faussaire, fromage, dossiers];
export const GAMES = [...BASE, ...TABLE, ...GROUPE, ...DEFIS];
/** Trois familles, pour alterner : bouger, réfléchir ensemble, défi sur téléphone. */
export const FAM = [['Au joystick', [soleil, arene, fils, ...TABLE]], ['En groupe', [qui, vannes, fromage, faussaire, dossiers, ...GROUPE]], ['Défis au téléphone', DEFIS]];
