// Turns the society recorded by capture-hns.mjs into the data behind the
// relationship map on the case study: who was tied to whom, and how, on each
// recorded day. Nothing is added: people, ties and figures are read from the
// simulator's own saves. Only the positions on the page are worked out here.
//
// usage: node scripts/build-society.mjs <capture-dir>
import { readFileSync, writeFileSync } from 'node:fs';

const dir = process.argv[2];
if (!dir) {
  console.error('usage: node scripts/build-society.mjs <capture-dir>');
  process.exit(1);
}
const DAYS = [0, 30, 90, 180, 365];
// Every kind of tie the engine names, except passing acquaintance.
const KINDS = ['friendship', 'family', 'kin', 'romantic', 'mentorship', 'partnership', 'rivalry', 'distrust', 'hostility'];
const W = 1000;
const H = 620;

const worlds = DAYS.map((d) => JSON.parse(readFileSync(`${dir}/world-day-${d}.json`, 'utf8')));
const last = worlds.at(-1);
const ids = last.roster;
const at = new Map(ids.map((id, i) => [id, i]));

const frames = worlds.map((w) => {
  const here = (id) => w.people[id]?.alive;
  const ties = [];
  const counts = KINDS.map(() => 0);
  let known = 0;
  for (const r of Object.values(w.rels)) {
    if (!here(r.a) || !here(r.b)) continue;
    known++;
    const k = KINDS.indexOf(r.kind);
    if (k < 0) continue;
    counts[k]++;
    ties.push([at.get(r.a), at.get(r.b), k]);
  }
  ties.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const snap = w.history.at(-1);
  const said = w.chronicle.filter((c) => c.day <= w.day).at(-1);
  return {
    day: w.day,
    people: Object.values(w.people).filter((p) => p.alive).length,
    known,
    happiness: snap ? Math.round(snap.happiness) : null,
    stories: w.stories.length,
    events: w.events.length,
    counts,
    said: said ? { day: said.day, text: said.text } : null,
    ties,
  };
});

// A plain force layout over every tie that appears on any recorded day, so
// people keep one position while the ties around them change.
let seed = 20261224;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const n = ids.length;
const pos = ids.map(() => [rand() - 0.5, rand() - 0.5]);
const pull = new Map();
frames.forEach((f, i) => {
  for (const [a, b, k] of f.ties) {
    const key = `${a}-${b}`;
    const warm = k < 6 ? 1 : 0.25;
    pull.set(key, Math.max(pull.get(key) ?? 0, warm * (0.5 + i / 8)));
  }
});
const springs = [...pull].map(([key, w]) => [...key.split('-').map(Number), w]);
for (let step = 0; step < 900; step++) {
  const heat = 0.08 * (1 - step / 900) + 0.002;
  const move = pos.map(() => [0, 0]);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = pos[i][0] - pos[j][0];
      const dy = pos[i][1] - pos[j][1];
      const d2 = dx * dx + dy * dy + 1e-4;
      const f = 0.012 / d2;
      move[i][0] += dx * f; move[i][1] += dy * f;
      move[j][0] -= dx * f; move[j][1] -= dy * f;
    }
    move[i][0] -= pos[i][0] * 0.9;
    move[i][1] -= pos[i][1] * 0.9;
  }
  for (const [a, b, w] of springs) {
    const dx = pos[b][0] - pos[a][0];
    const dy = pos[b][1] - pos[a][1];
    const d = Math.hypot(dx, dy) + 1e-6;
    const f = (d - 0.09) * 0.55 * w;
    move[a][0] += (dx / d) * f; move[a][1] += (dy / d) * f;
    move[b][0] -= (dx / d) * f; move[b][1] -= (dy / d) * f;
  }
  for (let i = 0; i < n; i++) {
    const m = Math.hypot(...move[i]) + 1e-9;
    const c = Math.min(m, heat) / m;
    pos[i][0] += move[i][0] * c;
    pos[i][1] += move[i][1] * c;
  }
}
const xs = pos.map((p) => p[0]);
const ys = pos.map((p) => p[1]);
const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
const PAD = 34;
const people = ids.map((id, i) => {
  const p = last.people[id];
  return {
    name: p.name,
    work: p.occupation,
    x: Math.round(PAD + ((pos[i][0] - x0) / (x1 - x0)) * (W - 2 * PAD)),
    y: Math.round(PAD + ((pos[i][1] - y0) / (y1 - y0)) * (H - 2 * PAD)),
    from: p.arrivedDay > 0 ? p.arrivedDay : 0,
    ...(p.alive ? {} : { until: p.departedDay }),
  };
});

const out = { seed: last.seed, town: last.name, motto: last.motto, width: W, height: H, kinds: KINDS, people, frames };
writeFileSync('src/content/society.generated.json', JSON.stringify(out) + '\n');
console.log(last.name, 'seed', last.seed, '·', people.length, 'people');
for (const f of frames) console.log('day', f.day, 'people', f.people, 'known', f.known, 'drawn', f.ties.length, f.counts.join(' '), f.said?.text ?? '');
