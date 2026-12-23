import { open } from './shots.mjs'; const { b, tv, phone, errs } = await open(); const out = '/tmp/s'; (await import('fs')).mkdirSync(out, { recursive: true });
const p1 = await phone('Med'); await p1.waitForTimeout(800); await p1.screenshot({ path: out + '/ph-lobby.png' });
await tv.evaluate(() => { for (let i = 0; i < 8; i++) setTimeout(() => __rr.bots.add(), i * 60); }); await tv.waitForTimeout(6000); await tv.screenshot({ path: out + '/lobby.png' });
console.log(await tv.evaluate(() => [__rr.world.fps, __rr.show.players.length, __rr.show.vip]), errs); await b.close();
