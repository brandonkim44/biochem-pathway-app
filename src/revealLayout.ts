import type { Term } from "./types";

type Size = { width: number; height: number };

// A node in the layered drawing: a real magnet, or a "lane" that keeps a long arrow
// out of the way of the magnets it skips over.
type Node = { id: string; term?: Term; lane?: string; layer: number };

/**
 * Lays the magnets out as a layered graph so every step of the pathway sits one row below
 * the one before it. Where the pathway branches, the branches sit side by side in the same
 * row, so no two arrows share a path. Pathways that need more rows than the fridge can hold
 * wrap into extra columns, and the number of columns adapts to the fridge size, so the same
 * code serves a phone or a desktop.
 *
 * Returns each magnet's top-left corner as a percentage of the fridge.
 */
export function revealPositions(
  terms: Term[],
  links: Array<[string, string]>,
  fridge: Size,
  rect: Size,
  oval: Size,
  ring = false,
  diagram?: Record<string, [number, number]>,
): Map<string, { x: number; y: number }> {
  const result = new Map<string, { x: number; y: number }>();
  if (!terms.length) return result;

  const sizeOf = (term: Term) => (term.shape === "oval" ? oval : rect);
  const byName = new Map(terms.map((term) => [term.name, term]));

  // ---- 0. a hand-drawn diagram: magnets centred at fixed percentages of the fridge ----
  if (diagram && terms.every((term) => diagram[term.name])) {
    const boxes = terms.map((term) => {
      const size = sizeOf(term);
      const [cx, cy] = diagram[term.name];
      return { term, x: (cx / 100) * fridge.width - size.width / 2, y: (cy / 100) * fridge.height - size.height / 2, ...size };
    });
    const fits = boxes.every(
      (a, i) =>
        a.x >= 0 &&
        a.y >= 0 &&
        a.x + a.width <= fridge.width &&
        a.y + a.height <= fridge.height &&
        boxes.slice(i + 1).every((b) => !(a.x < b.x + b.width + 8 && b.x < a.x + a.width + 8 && a.y < b.y + b.height + 8 && b.y < a.y + a.height + 8)),
    );
    // Narrow screens cannot hold the diagram, so they fall back to the automatic layout.
    if (fits) {
      boxes.forEach((box) => result.set(box.term.name, { x: (box.x / fridge.width) * 100, y: (box.y / fridge.height) * 100 }));
      return result;
    }
  }

  // ---- 1. graph, with arrows that run "backwards" (cycles) set aside ----
  const out = new Map<string, string[]>();
  const hasInput = new Set<string>();
  const edges: Array<[string, string]> = [];
  const edgeSeen = new Set<string>();
  links.forEach(([from, to]) => {
    if (!byName.has(from) || !byName.has(to) || edgeSeen.has(`${from}>${to}`)) return;
    edgeSeen.add(`${from}>${to}`);
    edges.push([from, to]);
    out.set(from, [...(out.get(from) ?? []), to]);
    hasInput.add(to);
  });

  const state = new Map<string, 0 | 1 | 2>();
  const preorder: string[] = [];
  const finished: string[] = [];
  const back = new Set<string>();
  const visit = (name: string) => {
    state.set(name, 1);
    preorder.push(name);
    for (const to of out.get(name) ?? []) {
      const s = state.get(to) ?? 0;
      if (s === 1) back.add(`${name}>${to}`);
      else if (s === 0) visit(to);
    }
    state.set(name, 2);
    finished.push(name);
  };
  const roots = terms.filter((term) => !hasInput.has(term.name)).map((term) => term.name);
  // A ring starts at the molecule the first arrow leaves (the cycle's entry), even when
  // other molecules (e.g. acetyl-CoA) feed into the cycle from outside.
  const first = ring ? [links[0]?.[0] ?? terms[0].name] : roots.length ? roots : [links[0]?.[0] ?? terms[0].name];
  [...first, ...roots, ...terms.map((term) => term.name)].forEach((name) => {
    if (!state.get(name)) visit(name);
  });

  const forward = edges.filter(([from, to]) => !back.has(`${from}>${to}`));
  const into = new Map<string, string[]>();
  forward.forEach(([from, to]) => into.set(to, [...(into.get(to) ?? []), from]));
  const outFwd = new Map<string, string[]>();
  forward.forEach(([from, to]) => outFwd.set(from, [...(outFwd.get(from) ?? []), to]));

  // ---- 1b. cycles: lay the magnets round an ellipse, following the flow ----
  if (ring && back.size) {
    const start = preorder[0];
    const closing = [...back].map((key) => key.split(">")).find(([, to]) => to === start)?.[0];
    if (closing) {
      const reach = (from: string, edgesOf: Map<string, string[]>) => {
        const seen = new Set([from]);
        const stack = [from];
        while (stack.length) {
          for (const next of edgesOf.get(stack.pop() as string) ?? []) {
            if (!seen.has(next)) {
              seen.add(next);
              stack.push(next);
            }
          }
        }
        return seen;
      };
      const fromStart = reach(start, outFwd);
      const toClosing = reach(closing, into);
      const order = preorder.filter((name) => fromStart.has(name) && toClosing.has(name));
      // Longest-path depth gives the order round the ring; side molecules sit inside it.
      const depth = new Map<string, number>();
      [...finished].reverse().forEach((name) => {
        depth.set(name, Math.max(-1, ...(into.get(name) ?? []).map((from) => depth.get(from) ?? -1)) + 1);
      });
      order.sort((a, b) => (depth.get(a) as number) - (depth.get(b) as number));
      const inside = terms.map((term) => term.name).filter((name) => !order.includes(name));

      const w = Math.max(rect.width, oval.width);
      const h = Math.max(rect.height, oval.height);
      const cx = fridge.width / 2;
      const top0 = fridge.height * 0.19;
      const cy = top0 + (fridge.height - top0 - 16) / 2;
      const rx = (fridge.width * 0.98 - w) / 2;
      const ry = (fridge.height - top0 - 16 - h) / 2;
      const boxes = new Map<string, { x: number; y: number; width: number; height: number }>();
      const put = (name: string, px: number, py: number) => {
        const size = sizeOf(byName.get(name) as Term);
        boxes.set(name, { x: px - size.width / 2, y: py - size.height / 2, ...size });
      };
      order.forEach((name, index) => {
        const angle = -Math.PI / 2 + (index / order.length) * Math.PI * 2;
        put(name, cx + rx * Math.cos(angle), cy + ry * Math.sin(angle));
      });
      // Side molecules (e.g. an enzyme-bound intermediate) sit just inside the ring, by their enzyme.
      inside.forEach((name, index) => {
        const mate = edges.map(([a, b]) => (a === name ? b : b === name ? a : null)).find((n) => n && boxes.has(n));
        const base = mate ? (boxes.get(mate) as { x: number; y: number; width: number; height: number }) : null;
        const baseX = base ? base.x + base.width / 2 : cx;
        const baseY = base ? base.y + base.height / 2 : cy;
        const pull = 0.62 + 0.0 * index;
        put(name, cx + (baseX - cx) * pull, cy + (baseY - cy) * pull);
      });

      // Only use the ring when nothing collides; very narrow screens fall back to rows.
      const all = [...boxes.values()];
      const crowded = all.some((a, i) =>
        all.slice(i + 1).some(
          (b) => a.x < b.x + b.width + 6 && b.x < a.x + a.width + 6 && a.y < b.y + b.height + 6 && b.y < a.y + a.height + 6,
        ),
      );
      if (!crowded) {
        boxes.forEach((box, name) => {
          result.set(name, { x: (box.x / fridge.width) * 100, y: (box.y / fridge.height) * 100 });
        });
        return result;
      }
    }
  }

  // ---- 2. rows: each magnet sits just below the lowest thing that feeds it ----
  const layer = new Map<string, number>();
  [...finished].reverse().forEach((name) => {
    layer.set(name, Math.max(-1, ...(into.get(name) ?? []).map((from) => layer.get(from) as number)) + 1);
  });
  // Starting molecules drop down next to the reaction that uses them.
  [...finished].reverse().forEach((name) => {
    const next = outFwd.get(name);
    if (!into.has(name) && next?.length) {
      layer.set(name, Math.max(layer.get(name) as number, Math.min(...next.map((to) => layer.get(to) as number)) - 1));
    }
  });
  let rows = Math.max(...layer.values()) + 1;

  // ---- 3. lanes for arrows that skip rows, so branches stay side by side ----
  const nodes = new Map<string, Node>();
  terms.forEach((term) => nodes.set(term.name, { id: term.name, term, layer: layer.get(term.name) as number }));
  const above = new Map<string, string[]>();
  const below = new Map<string, string[]>();
  const connect = (a: string, b: string) => {
    below.set(a, [...(below.get(a) ?? []), b]);
    above.set(b, [...(above.get(b) ?? []), a]);
  };
  forward.forEach(([from, to]) => {
    let prev = from;
    const start = layer.get(from) as number;
    const end = layer.get(to) as number;
    for (let l = start + 1; l < end; l += 1) {
      const id = `lane:${from}>${to}:${l}`;
      nodes.set(id, { id, lane: `${from}>${to}`, layer: l });
      connect(prev, id);
      prev = id;
    }
    connect(prev, to);
  });

  // ---- 4. order each row (barycenter sweeps) so branches avoid crossing ----
  const preIndex = new Map(preorder.map((name, index) => [name, index]));
  const rank = (id: string) => preIndex.get(id) ?? (preIndex.get(id.split(":")[1].split(">")[0]) ?? 0) + 0.5;
  const layers: string[][] = Array.from({ length: rows }, () => []);
  [...nodes.values()].forEach((node) => layers[node.layer].push(node.id));
  layers.forEach((row) => row.sort((a, b) => rank(a) - rank(b)));
  const pullAbove = new Map<string, string[]>();
  const pullBelow = new Map<string, string[]>();
  edges.forEach(([from, to]) => {
    if (!back.has(`${from}>${to}`)) return;
    pullAbove.set(from, [...(pullAbove.get(from) ?? []), to]);
    pullBelow.set(to, [...(pullBelow.get(to) ?? []), from]);
  });
  const sweep = (down: boolean) => {
    const order = down ? layers.keys() : [...layers.keys()].reverse();
    for (const l of order) {
      const neighbourRow = layers[l + (down ? -1 : 1)];
      if (!neighbourRow) continue;
      const links = down ? above : below;
      const extra = down ? pullAbove : pullBelow;
      const score = new Map(
        layers[l].map((id, index) => {
          const near = [...(links.get(id) ?? []), ...(extra.get(id) ?? [])]
            .map((n) => neighbourRow.indexOf(n))
            .filter((i) => i >= 0);
          return [id, near.length ? near.reduce((a, b) => a + b, 0) / near.length : index] as const;
        }),
      );
      layers[l] = [...layers[l]].sort((a, b) => (score.get(a) as number) - (score.get(b) as number));
    }
  };
  for (let i = 0; i < 3; i += 1) {
    sweep(true);
    sweep(false);
  }

  // ---- 5. fit the rows into the fridge, wrapping into columns when they do not fit ----
  const left = fridge.width * 0.01;
  const top = fridge.height * 0.19;
  const availWidth = fridge.width * 0.98;
  const availHeight = fridge.height - top - 16;

  // A row with more magnets than fit across the fridge is split over several rows.
  const maxSlots = Math.max(1, Math.floor(availWidth / (rect.width + 8)));
  const split: string[][] = [];
  layers.forEach((row) => {
    const pieces = Math.ceil(row.length / maxSlots);
    const size = Math.ceil(row.length / pieces);
    for (let k = 0; k < pieces; k += 1) split.push(row.slice(k * size, (k + 1) * size));
  });
  layers.length = 0;
  layers.push(...split);
  rows = layers.length;
  layers.forEach((row, index) =>
    row.forEach((id) => {
      const node = nodes.get(id) as Node;
      node.layer = index;
      if (node.term) layer.set(id, index);
    }),
  );

  const rowHeight = layers.map((row) =>
    Math.max(...row.map((id) => (nodes.get(id)?.term ? sizeOf(nodes.get(id)?.term as Term).height : 0))),
  );
  type Block = { from: number; to: number; slots: number; slot: number; height: number };
  type Box = { x: number; y: number; width: number; height: number };

  const laneInside = (id: string, from: number, to: number) => {
    const node = nodes.get(id) as Node;
    if (!node.lane) return true;
    // a lane only needs room when the whole arrow stays inside this block
    const [a, b] = node.lane.split(">");
    return (layer.get(a) as number) >= from && (layer.get(b) as number) < to;
  };

  const blocksFor = (count: number, gap: number, extra: number): Block[] => {
    // split the rows into `count` consecutive blocks, minimising the tallest block
    const blockHeight = (a: number, b: number) =>
      rowHeight.slice(a, b).reduce((x, y) => x + y, 0) + (b - a - 1) * gap + extra;
    const best: number[][] = [];
    const cut: number[][] = [];
    for (let j = 1; j <= count; j += 1) {
      best[j] = [];
      cut[j] = [];
      for (let i = j; i <= rows; i += 1) {
        if (j === 1) {
          best[1][i] = blockHeight(0, i);
          cut[1][i] = 0;
          continue;
        }
        let min = Infinity;
        for (let m = j - 1; m < i; m += 1) {
          const value = Math.max(best[j - 1][m], blockHeight(m, i));
          if (value < min) {
            min = value;
            cut[j][i] = m;
          }
        }
        best[j][i] = min;
      }
    }
    const bounds: number[] = [rows];
    for (let j = count, i = rows; j > 1; j -= 1) {
      i = cut[j][i];
      bounds.unshift(i);
    }
    bounds.unshift(0);

    return bounds.slice(0, -1).map((from, index) => {
      const to = bounds[index + 1];
      const slots = Math.max(...layers.slice(from, to).map((row) => row.filter((id) => laneInside(id, from, to)).length));
      const widest = Math.max(
        ...layers
          .slice(from, to)
          .flat()
          .map((id) => (nodes.get(id)?.term ? sizeOf(nodes.get(id)?.term as Term).width : 0)),
      );
      return { from, to, slots, slot: widest + 8, height: blockHeight(from, to) };
    });
  };

  // Spread the spare room evenly and return every magnet's box in pixels.
  const place = (blocks: Block[], extra: number): Map<string, Box> => {
    const boxes = new Map<string, Box>();
    const baseWidth = blocks.reduce((sum, b) => sum + b.slots * b.slot, 0);
    const avgSlot = baseWidth / blocks.reduce((sum, b) => sum + b.slots, 0);
    const idealMargin = avgSlot * 0.5;
    // Grow the spacing up to 2x when there is room; otherwise squeeze only the side margins.
    const grow = Math.min(2, availWidth / (baseWidth + (blocks.length + 1) * idealMargin));
    const scale = Math.max(1, grow);
    const margin = grow >= 1 ? idealMargin * scale : Math.max(0, (availWidth - baseWidth) / (blocks.length + 1));
    const usedWidth = baseWidth * scale + (blocks.length + 1) * margin;
    let cursor = left + (availWidth - usedWidth) / 2 + margin;

    const extraFor = (index: number) => (index > 0 ? extra : 0);
    const gap = Math.max(
      10,
      Math.min(
        64,
        ...blocks.map((b, index) => {
          const used = rowHeight.slice(b.from, b.to).reduce((x, y) => x + y, 0) + extraFor(index);
          return b.to - b.from > 1 ? (availHeight - used) / (b.to - b.from - 1) : 64;
        }),
      ),
    );

    blocks.forEach((block, index) => {
      const slotPx = block.slot * scale;
      const heightSum = rowHeight.slice(block.from, block.to).reduce((a, b) => a + b, 0);
      const total = heightSum + (block.to - block.from - 1) * gap + extraFor(index);
      let y = top + Math.max(0, (availHeight - total) / 2);

      for (let l = block.from; l < block.to; l += 1) {
        const row = layers[l].filter((id) => laneInside(id, block.from, block.to));
        row.forEach((id, slot) => {
          const term = nodes.get(id)?.term;
          if (!term) return;
          const size = sizeOf(term);
          const centre = cursor + (slot + 0.5 + (block.slots - row.length) / 2) * slotPx;
          boxes.set(term.name, {
            x: centre - size.width / 2,
            y: y + (rowHeight[l] - size.height) / 2,
            ...size,
          });
        });
        y += rowHeight[l] + gap + (l === block.from ? extraFor(index) : 0);
      }
      cursor += block.slots * slotPx + margin;
    });
    return boxes;
  };

  // How messy a layout would look: arrows that cross a magnet or run on top of each other.
  const mess = (boxes: Map<string, Box>) => {
    const curve = (from: Box, to: Box) => {
      const a = { x: from.x + from.width / 2, y: from.y + from.height };
      const b = { x: to.x + to.width / 2, y: to.y };
      const drop = b.y - a.y;
      const dy = drop >= 0 || drop < -150 ? Math.max(46, Math.abs(drop) * 0.5) : 26 + -drop * 0.08;
      return Array.from({ length: 31 }, (_, i) => {
        const t = i / 30;
        const u = 1 - t;
        return {
          x: u ** 3 * a.x + 3 * u * u * t * a.x + 3 * u * t * t * b.x + t ** 3 * b.x,
          y: u ** 3 * a.y + 3 * u * u * t * (a.y + dy) + 3 * u * t * t * (b.y - dy) + t ** 3 * b.y,
        };
      });
    };
    const drawn = edges
      .map(([from, to]) => ({ from, to, points: curve(boxes.get(from) as Box, boxes.get(to) as Box) }))
      .filter((edge) => boxes.has(edge.from) && boxes.has(edge.to));
    let score = 0;
    drawn.forEach((edge) => {
      boxes.forEach((box, name) => {
        if (name === edge.from || name === edge.to) return;
        if (edge.points.some((q) => q.x > box.x - 3 && q.x < box.x + box.width + 3 && q.y > box.y - 3 && q.y < box.y + box.height + 3)) {
          score += 10;
        }
      });
    });
    for (let i = 0; i < drawn.length; i += 1) {
      for (let j = i + 1; j < drawn.length; j += 1) {
        const shared = [drawn[i].from, drawn[i].to].some((n) => n === drawn[j].from || n === drawn[j].to);
        let close = 0;
        drawn[i].points.forEach((q) =>
          drawn[j].points.forEach((r) => {
            if (Math.hypot(q.x - r.x, q.y - r.y) < 6) close += 1;
          }),
        );
        if (close > (shared ? 14 : 2)) score += 4;
      }
    }
    return score;
  };

  // Try several column counts and spacings; keep the one that fits and looks cleanest.
  const evaluate = (count: number, gap: number, extra: number) => {
    const blocks = blocksFor(count, gap, extra);
    const tall = Math.max(...blocks.map((b) => b.height)) / availHeight;
    const wide = (blocks.reduce((sum, b) => sum + b.slots * b.slot, 0) + (blocks.length + 1) * 8) / availWidth;
    const overflow = Math.max(tall, wide, 1) - 1;
    const boxes = place(blocks, extra);
    const tidy = mess(boxes);
    return { boxes, tidy, score: overflow * 1000 + tidy + count * 3 + (gap === 18 ? 1 : gap === 14 ? 3 : 0) + extra / 40 };
  };
  let best = evaluate(1, 30, 0);
  let config = { count: 1, gap: 30, extra: 0 };
  for (let count = 1; count <= Math.min(rows, 6); count += 1) {
    for (const gap of [30, 18, 14]) {
      for (const extra of [0, 40, 80]) {
        const candidate = evaluate(count, gap, extra);
        if (candidate.score < best.score) {
          best = candidate;
          config = { count, gap, extra };
        }
      }
    }
  }

  // Untangle what is left by swapping neighbouring magnets in a row while that helps.
  for (let pass = 0; pass < 3 && best.tidy > 0; pass += 1) {
    let improved = false;
    for (const row of layers) {
      for (let i = 0; i + 1 < row.length; i += 1) {
        [row[i], row[i + 1]] = [row[i + 1], row[i]];
        const candidate = evaluate(config.count, config.gap, config.extra);
        if (candidate.score < best.score - 0.01) {
          best = candidate;
          improved = true;
        } else {
          [row[i], row[i + 1]] = [row[i + 1], row[i]];
        }
      }
    }
    if (!improved) break;
  }

  best.boxes.forEach((box, name) => {
    // never let a magnet hang off the edge of the fridge
    const x = Math.min(Math.max(box.x, 0), Math.max(0, fridge.width - box.width));
    const y = Math.min(Math.max(box.y, 0), Math.max(0, fridge.height - box.height - 4));
    result.set(name, { x: (x / fridge.width) * 100, y: (y / fridge.height) * 100 });
  });
  return result;
}
