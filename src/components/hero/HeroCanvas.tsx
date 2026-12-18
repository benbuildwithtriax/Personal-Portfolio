"use client";

import { useEffect, useRef } from "react";

type Node = {
  ax: number; // lattice position
  ay: number;
  bx: number; // system-graph position
  by: number;
  ox: number; // pointer offset (eased)
  oy: number;
  sx: number; // intro scatter
  sy: number;
  r: number;
  accent: boolean;
  phase: number;
};

type Edge = { a: number; b: number; double?: boolean };

const LAYERS = ["interface", "api", "retrieval", "model", "data"];

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Honeycomb lattice (graphene-like): hexagon corners, deduplicated. */
function buildLattice(w: number, h: number, s: number, rand: () => number) {
  const pts: { x: number; y: number }[] = [];
  const key = new Map<string, number>();
  const bonds = new Set<string>();
  const edges: Edge[] = [];
  const hw = Math.sqrt(3) * s;
  const vh = 1.5 * s;
  const cols = Math.ceil(w / hw) + 2;
  const rows = Math.ceil(h / vh) + 2;
  const add = (x: number, y: number) => {
    const k = `${Math.round(x)}:${Math.round(y)}`;
    let i = key.get(k);
    if (i === undefined) {
      i = pts.length;
      pts.push({ x, y });
      key.set(k, i);
    }
    return i;
  };
  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      const cx = col * hw + (row % 2 ? hw / 2 : 0);
      const cy = row * vh;
      const ids: number[] = [];
      for (let k = 0; k < 6; k++) {
        const ang = (Math.PI / 3) * k + Math.PI / 6;
        ids.push(add(cx + s * Math.cos(ang), cy + s * Math.sin(ang)));
      }
      for (let k = 0; k < 6; k++) {
        const a = ids[k];
        const b = ids[(k + 1) % 6];
        const bk = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (bonds.has(bk)) continue;
        bonds.add(bk);
        // Leave some bonds out so it reads as molecules, not a grid.
        if (rand() < 0.3) continue;
        edges.push({ a, b, double: rand() < 0.09 });
      }
    }
  }
  // Keep only points inside the canvas (with margin).
  const keep = pts.map((p) => p.x > -s && p.x < w + s && p.y > -s && p.y < h + s);
  const remap = new Map<number, number>();
  const out: { x: number; y: number }[] = [];
  pts.forEach((p, i) => {
    if (keep[i]) {
      remap.set(i, out.length);
      out.push({ x: p.x + (rand() - 0.5) * s * 0.12, y: p.y + (rand() - 0.5) * s * 0.12 });
    }
  });
  const outEdges = edges
    .filter((e) => remap.has(e.a) && remap.has(e.b))
    .map((e) => ({ a: remap.get(e.a)!, b: remap.get(e.b)!, double: e.double }));
  return { points: out, edges: outEdges };
}

export function HeroCanvas({ targetId }: { targetId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = document.getElementById(targetId);
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let w = 0, h = 0, dpr = 1;
    let nodes: Node[] = [];
    let latticeEdges: Edge[] = [];
    let graphEdges: Edge[] = [];
    let layerX: number[] = [];
    let graphTop = 0;
    let pointer = { x: -9999, y: -9999, active: false };
    let t = 0; // scroll morph progress 0..1
    let start = performance.now();
    let frame = 0;
    let visible = true;
    let pulses: { e: number; p: number; speed: number }[] = [];
    // Colours come from the theme tokens, as "r,g,b" for rgba() strings.
    let pal = { fg: "236,231,221", accent: "200,242,90", mute: "143,139,131" };
    function readPalette() {
      const cs = getComputedStyle(document.documentElement);
      const rgb = (name: string, fallback: string) => {
        const hex = cs.getPropertyValue(name).trim().replace("#", "");
        if (!/^[0-9a-f]{6}$/i.test(hex)) return fallback;
        return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
      };
      pal = {
        fg: rgb("--color-ivory", pal.fg),
        accent: rgb("--color-lime", pal.accent),
        mute: rgb("--color-mute", pal.mute),
      };
    }

    function build() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rand = mulberry32(20261218);
      const small = w < 768;
      const spacing = small ? 34 : Math.max(38, Math.min(54, w / 30));
      const { points, edges } = buildLattice(w, h, spacing, rand);
      latticeEdges = edges;

      // System graph: layered columns on the right part of the canvas.
      const left = small ? w * 0.08 : w * 0.46;
      const right = small ? w * 0.92 : w * 0.94;
      const top = h * (small ? 0.5 : 0.2);
      const bottom = h * (small ? 0.9 : 0.82);
      graphTop = top;
      layerX = LAYERS.map((_, i) => left + ((right - left) * i) / (LAYERS.length - 1));

      // Assign lattice points to layers by x order (short, readable morphs).
      const order = points.map((p, i) => ({ i, x: p.x })).sort((a, b) => a.x - b.x);
      const per = Math.ceil(order.length / LAYERS.length);
      const members: number[][] = LAYERS.map(() => []);
      order.forEach((o, rank) => {
        const L = Math.min(LAYERS.length - 1, Math.floor(rank / per));
        members[L].push(o.i);
      });

      const bPos: { x: number; y: number }[] = new Array(points.length);
      members.forEach((ids, L) => {
        ids.sort((a, b) => points[a].y - points[b].y);
        // Only a handful of nodes are "real" graph nodes; the rest collapse
        // into them, so the graph reads clearly.
        const slots = Math.max(3, Math.round(4 + (L === 2 ? 2 : 0) + (L === 0 ? -1 : 0)));
        ids.forEach((id, k) => {
          const slot = Math.floor((k / ids.length) * slots);
          const y = top + ((bottom - top) * (slot + 0.5)) / slots;
          bPos[id] = {
            x: layerX[L] + (rand() - 0.5) * 1.5,
            y: y + (rand() - 0.5) * 1.5,
          };
        });
      });

      nodes = points.map((p, i) => ({
        ax: p.x,
        ay: p.y,
        bx: bPos[i].x,
        by: bPos[i].y,
        ox: 0,
        oy: 0,
        sx: (rand() - 0.5) * w * 0.5,
        sy: (rand() - 0.5) * h * 0.5,
        r: rand() < 0.08 ? 2.4 : 1.4,
        accent: rand() < 0.05,
        phase: rand() * Math.PI * 2,
      }));

      // Graph edges: connect slot representatives of neighbouring layers.
      graphEdges = [];
      const reps: number[][] = members.map((ids) => {
        const seen = new Map<string, number>();
        ids.forEach((id) => {
          const k = Math.round(bPos[id].y / 4).toString();
          if (!seen.has(k)) seen.set(k, id);
        });
        return Array.from(seen.values());
      });
      for (let L = 0; L < reps.length - 1; L++) {
        reps[L].forEach((a) => {
          const next = reps[L + 1]
            .slice()
            .sort((x, y) => Math.abs(bPos[x].y - bPos[a].y) - Math.abs(bPos[y].y - bPos[a].y));
          graphEdges.push({ a, b: next[0] });
          if (next[1] !== undefined && rand() < 0.55) graphEdges.push({ a, b: next[1] });
        });
      }
      pulses = graphEdges
        .filter(() => rand() < 0.35)
        .map(() => ({ e: Math.floor(rand() * graphEdges.length), p: rand(), speed: 0.004 + rand() * 0.006 }));
    }

    function readScroll() {
      const r = host!.getBoundingClientRect();
      const travel = Math.max(1, r.height - window.innerHeight);
      t = reduce ? 0 : clamp(-r.top / travel);
      host!.style.setProperty("--t", t.toFixed(4));
    }

    function draw(now: number) {
      const intro = reduce ? 1 : easeOutExpo(clamp((now - start) / 1400));
      const m = ease(t);
      ctx!.clearRect(0, 0, w, h);

      // Positions.
      const px = new Float32Array(nodes.length);
      const py = new Float32Array(nodes.length);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const drift = reduce ? 0 : Math.sin(now / 2400 + n.phase) * 1.6 * (1 - m);
        let x = n.ax + (n.bx - n.ax) * m + n.sx * (1 - intro);
        let y = n.ay + (n.by - n.ay) * m + n.sy * (1 - intro) + drift;
        if (fine && !reduce) {
          let tx = 0, ty = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d = Math.hypot(dx, dy);
            const R = 150;
            if (d < R && d > 0.001) {
              const f = Math.pow(1 - d / R, 2) * 28;
              tx = (dx / d) * f;
              ty = (dy / d) * f;
            }
          }
          n.ox += (tx - n.ox) * 0.12;
          n.oy += (ty - n.oy) * 0.12;
          x += n.ox;
          y += n.oy;
        }
        px[i] = x;
        py[i] = y;
      }

      // Lattice bonds fade out as the graph forms.
      const latticeAlpha = (1 - m) * 0.16 * intro;
      if (latticeAlpha > 0.005) {
        ctx!.lineWidth = 1;
        ctx!.strokeStyle = `rgba(${pal.fg},${latticeAlpha})`;
        ctx!.beginPath();
        for (const e of latticeEdges) {
          ctx!.moveTo(px[e.a], py[e.a]);
          ctx!.lineTo(px[e.b], py[e.b]);
          if (e.double) {
            const dx = px[e.b] - px[e.a];
            const dy = py[e.b] - py[e.a];
            const len = Math.hypot(dx, dy) || 1;
            const nx = (-dy / len) * 3.2;
            const ny = (dx / len) * 3.2;
            ctx!.moveTo(px[e.a] + nx, py[e.a] + ny);
            ctx!.lineTo(px[e.b] + nx, py[e.b] + ny);
          }
        }
        ctx!.stroke();
      }

      // System-graph edges fade in.
      const graphAlpha = m * 0.22;
      if (graphAlpha > 0.005) {
        ctx!.strokeStyle = `rgba(${pal.fg},${graphAlpha})`;
        ctx!.beginPath();
        for (const e of graphEdges) {
          const ax = px[e.a], ay = py[e.a], bx = px[e.b], by = py[e.b];
          const mx = (ax + bx) / 2;
          ctx!.moveTo(ax, ay);
          ctx!.bezierCurveTo(mx, ay, mx, by, bx, by);
        }
        ctx!.stroke();

        // Signals travelling through the system.
        if (!reduce && m > 0.6) {
          ctx!.fillStyle = `rgba(${pal.accent},${(m - 0.6) * 2.2})`;
          for (const p of pulses) {
            p.p = (p.p + p.speed) % 1;
            const e = graphEdges[p.e];
            if (!e) continue;
            const ax = px[e.a], ay = py[e.a], bx = px[e.b], by = py[e.b];
            const mx = (ax + bx) / 2;
            const u = p.p, v = 1 - u;
            const x = v * v * v * ax + 3 * v * v * u * mx + 3 * v * u * u * mx + u * u * u * bx;
            const y = v * v * v * ay + 3 * v * v * u * ay + 3 * v * u * u * by + u * u * u * by;
            ctx!.beginPath();
            ctx!.arc(x, y, 1.8, 0, Math.PI * 2);
            ctx!.fill();
          }
        }

        // Layer labels.
        ctx!.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx!.textAlign = "center";
        ctx!.fillStyle = `rgba(${pal.mute},${clamp((m - 0.55) * 2.5)})`;
        const labelY = graphTop - 36;
        LAYERS.forEach((label, i) => ctx!.fillText(label.toUpperCase(), layerX[i], labelY));
      }

      // Nodes.
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const a = n.accent ? 0.95 : 0.5 + 0.2 * m;
        ctx!.fillStyle = n.accent ? `rgba(${pal.accent},${a * intro})` : `rgba(${pal.fg},${a * intro})`;
        ctx!.beginPath();
        ctx!.arc(px[i], py[i], n.r + (n.accent ? 0.6 : 0) + m * 0.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const loop = (now: number) => {
      frame = 0;
      if (!visible) return;
      draw(now);
      if (!reduce) frame = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!frame && visible) frame = requestAnimationFrame(loop);
    };

    readPalette();
    build();
    readScroll();
    start = performance.now();
    kick();

    const ro = new ResizeObserver(() => {
      build();
      readScroll();
      if (reduce) draw(performance.now());
      else kick();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) kick();
    });
    io.observe(canvas);

    const onVis = () => {
      visible = !document.hidden;
      if (visible) kick();
    };
    const onScroll = () => readScroll();
    const onTheme = () => {
      readPalette();
      if (reduce) draw(performance.now());
      else kick();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
    };
    const onLeave = () => {
      pointer.active = false;
    };

    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("themechange", onTheme);
    if (fine && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onTheme);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [targetId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_80%,transparent)] md:[mask-image:linear-gradient(90deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.5)_35%,#000_60%)]"
    />
  );
}
