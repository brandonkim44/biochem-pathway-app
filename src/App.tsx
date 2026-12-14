import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

import { correctLinks, pathways, sharedPositions, type Pathway, type Term } from "./pathways";
import { revealPositions } from "./revealLayout";

const dashboardPositions = [
  { top: "16%", left: "10%", rotate: -3.2 },
  { top: "31%", left: "49%", rotate: 2.1 },
  { top: "51%", left: "13%", rotate: 1.5 },
  { top: "66%", left: "58%", rotate: -2.4 },
  { top: "80%", left: "17%", rotate: 2.8 },
];

// Larger pathways (more magnets than preset spots) are laid out on a jittered grid.
function gridPositions(count: number): Array<readonly [number, number, number]> {
  const cols = Math.ceil(Math.sqrt(count * 1.4));
  const rows = Math.ceil(count / cols);
  const cells: Array<readonly [number, number, number]> = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      cells.push([
        3 + (col / cols) * 76,
        // sharedPositions' y range (9-73) is remapped by scatterTerms below
        9 + (row / rows) * 64,
        0,
      ] as const);
    }
  }
  return cells;
}

function scatterTerms(terms: Term[]): Term[] {
  const source = terms.length > sharedPositions.length ? gridPositions(terms.length) : sharedPositions;
  const positions = [...source].sort(() => Math.random() - 0.5);
  const shuffledTerms = [...terms].sort(() => Math.random() - 0.5);

  return shuffledTerms.map((term, index) => ({
    ...term,
    x: positions[index][0] + (Math.random() * 6 - 3),
    // keep magnets below the freezer strip where the pathway title sits
    y: 18 + ((positions[index][1] - 9) / 64) * 58 + (Math.random() * 6 - 3),
    rotate: Math.random() * 8 - 4,
  }));
}

function FridgeDrawing() {
  return (
    <svg
      className="fridge-drawing"
      viewBox="0 0 670 720"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="fridge-pen" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#fridge-pen)">
        <path className="pen-fill" d="M14 96C14 44 64 16 335 14C606 12 652 44 652 96L654 686C654 692 648 696 640 696L28 698C20 698 14 694 14 686Z" />
        {/* body: drawn twice, slightly off, like a re-traced pen line */}
        <path className="pen heavy" d="M14 96C14 44 64 16 335 14C606 12 652 44 652 96L654 686C654 692 648 696 640 696L28 698C20 698 14 694 14 686Z" />
        <path className="pen thin" d="M19 100C20 52 70 24 332 21C596 19 647 50 646 100L648 683C648 689 643 691 636 691L31 692" />
        {/* freezer / fridge door split */}
        <path className="pen heavy" d="M15 86C180 90 420 82 653 87" />
        <path className="pen thin" d="M17 93C200 96 430 90 651 94" />
        {/* door gap on the right edge */}
        <path className="pen thin" d="M626 100L628 676" />
        {/* hinges */}
        <path className="pen heavy" d="M14 120h18v26H14M14 600h18v26H14" />
        <path className="pen heavy" d="M14 170h18v26H14" />
        {/* freezer handle */}
        <path className="pen heavy" d="M590 30c-7 0-9 3-9 9v22c0 6 2 9 9 9s9-3 9-9V39c0-6-2-9-9-9z" />
        <path className="pen thin" d="M586 36v26" />
        {/* fridge handle */}
        <path className="pen heavy" d="M590 118c-8 0-10 4-10 10v176c0 7 3 10 10 10s10-3 10-10V128c0-6-2-10-10-10z" />
        <path className="pen thin" d="M585 128v166" />
        <path className="pen heavy" d="M600 140h14M600 292h14" />
        {/* brand badge on the freezer */}
        <path className="pen thin" d="M70 36h92c4 0 6 2 6 6v14c0 4-2 6-6 6H70c-4 0-6-2-6-6V42c0-4 2-6 6-6z" />
        <path className="pen thin" d="M78 49h30M114 49h38" />
        {/* feet / kick plate */}
        <path className="pen heavy" d="M44 700v14h58v-14M568 698v14h58v-14" />
        <path className="pen thin" d="M20 716C200 720 460 714 650 718" />
        {/* hatching shade: right edge and under the freezer split */}
        <path className="pen hatch" d="M636 130l-10 22M636 168l-10 22M636 206l-10 22M636 244l-10 22M636 282l-10 22M636 320l-10 22M636 358l-10 22M636 396l-10 22M636 434l-10 22M636 472l-10 22M636 510l-10 22M636 548l-10 22M636 586l-10 22M636 624l-10 22" />
        <path className="pen hatch" d="M40 104l16-10M80 106l16-10M120 106l16-10M160 106l16-10M200 106l16-10M240 105l16-10M280 105l16-10M320 104l16-10M360 104l16-10M400 103l16-10" />
        {/* shine strokes */}
        <path className="pen thin" d="M42 220C40 300 40 380 44 460M54 240C52 300 52 350 55 400" />
        {/* bottom shade */}
        <path className="pen hatch" d="M50 672l14-8M84 674l14-8M118 674l14-8M152 674l14-8M186 674l14-8M220 674l14-8M254 674l14-8" />
      </g>
    </svg>
  );
}

type Phase = "home" | "falling" | "zooming" | "briefing" | "open" | "closing";
type Box = { left: number; top: number; width: number; height: number };
type PlacedTerm = Term & { z: number; dx: number; dy: number };

const FALL_MS = 1450;
const ZOOM_MS = 850;
const FRIDGE_TOP = 56;

const fallDrift = [-34, 28, -18, 42, -26];
const fallSpin = [-38, 52, -64, 44, -30];

const motionMs = (ms: number) =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 40 : ms;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function expandedBox(): Box {
  const height = window.innerHeight - FRIDGE_TOP - 8;
  const width = window.innerWidth * 0.985;
  return {
    left: (window.innerWidth - width) / 2,
    top: FRIDGE_TOP,
    width,
    height,
  };
}

function Magnet({
  pathway,
  index,
  onClick,
}: {
  pathway: Pathway;
  index: number;
  onClick: () => void;
}) {
  const position = dashboardPositions[index];
  return (
    <button
      className="home-magnet"
      style={
        {
          "--top": position.top,
          "--left": position.left,
          "--rotation": `${position.rotate}deg`,
          "--i": index,
          "--drift": `${fallDrift[index]}px`,
          "--spin": `${fallSpin[index]}deg`,
        } as CSSProperties
      }
      onClick={onClick}
      aria-label={`Open ${pathway.name}`}
    >
      {pathway.name.split(" ").map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`}>{word}</span>
      ))}
    </button>
  );
}

function HowToPlay({ onStart }: { onStart: () => void }) {
  return (
    <div className="how-to" role="dialog" aria-labelledby="how-to-title">
      <h2 id="how-to-title">How to play</h2>
      <ol>
        <li>
          <strong>Goal:</strong> rebuild the pathway by linking the magnets in the order the
          reactions happen.
        </li>
        <li>
          <strong>Shapes matter.</strong> A rectangular magnet is a substrate or a product.
          An oval magnet is an enzyme.
        </li>
        <li>
          <strong>Drag</strong> magnets anywhere on the fridge to tidy them up.
        </li>
        <li>
          <strong>Draw an arrow</strong> by dragging from the dot at the <em>bottom</em> of one
          magnet to the dot at the <em>top</em> of the next. Don't forget - some enzymes can lead to more than one product!
        </li>
        <li>
          <strong>Stuck?</strong> Click or tap a magnet to flip it.
        </li>
        <li>
          <strong>Fix a mistake:</strong> double-click an arrow to delete it (on a phone, just tap
          it).
        </li>
        <li>
          <strong>Check your work or clear all the arrows with the buttons at the top</strong>
        </li>
      </ol>
      <p className="how-to-luck">Good luck!</p>
      <button className="back-magnet check-magnet start-magnet" onClick={onStart} autoFocus>
        start
      </button>
    </div>
  );
}

function CompleteModal({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="how-to complete-card" role="dialog" aria-labelledby="complete-title">
      <h2 id="complete-title">Great job!</h2>
      <p className="complete-text">The pathway is complete!</p>
      <button className="back-magnet check-magnet start-magnet" onClick={onRestart} autoFocus>
        restart
      </button>
    </div>
  );
}

function DraggableTerm({
  term,
  index,
  flipped,
  wrong,
  boundsRef,
  onMove,
  onRaise,
  onFlip,
  registerPort,
  onPortDown,
}: {
  term: PlacedTerm;
  index: number;
  flipped: boolean;
  wrong: boolean;
  boundsRef: RefObject<HTMLDivElement | null>;
  onMove: (name: string, x: number, y: number) => void;
  onRaise: (name: string) => void;
  onFlip: (name: string) => void;
  registerPort: (key: string, el: HTMLElement | null) => void;
  onPortDown: (name: string, event: ReactPointerEvent<HTMLElement>) => void;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const [held, setHeld] = useState(false);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = boundsRef.current?.getBoundingClientRect();
    if (event.button !== 0 || !bounds) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      offsetX: event.clientX - bounds.left - (term.x / 100) * bounds.width,
      offsetY: event.clientY - bounds.top - (term.y / 100) * bounds.height,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    setHeld(true);
    onRaise(term.name);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const bounds = boundsRef.current?.getBoundingClientRect();
    const element = elementRef.current;
    if (!drag || !bounds || !element) return;

    if (!drag.moved) {
      if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 4) return;
      drag.moved = true;
    }

    const left = clamp(
      event.clientX - bounds.left - drag.offsetX,
      0,
      Math.max(0, bounds.width - element.offsetWidth),
    );
    const top = clamp(
      event.clientY - bounds.top - drag.offsetY,
      0,
      Math.max(0, bounds.height - element.offsetHeight),
    );
    onMove(term.name, (left / bounds.width) * 100, (top / bounds.height) * 100);
  };

  const release = (isCancel: boolean) => {
    const drag = dragRef.current;
    dragRef.current = null;
    setHeld(false);
    if (drag && !drag.moved && !isCancel) onFlip(term.name);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onFlip(term.name);
      return;
    }
    const step = 2;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      onMove(term.name, clamp(term.x + move[0], 0, 85), clamp(term.y + move[1], 0, 90));
    }
  };

  return (
    <div
      ref={elementRef}
      role="button"
      tabIndex={0}
      data-name={term.name}
      className={`term-position ${flipped ? "is-flipped" : ""} ${held ? "is-held" : ""} ${wrong ? "is-wrong" : ""} ${term.shape === "oval" ? "is-oval" : ""}`}
      style={
        {
          "--x": `${term.x}%`,
          "--y": `${term.y}%`,
          "--rotation": `${term.rotate}deg`,
          "--i": index,
          "--dx": `${term.dx}px`,
          "--dy": `${term.dy}px`,
          zIndex: flipped ? 999 : term.z,
        } as CSSProperties
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => release(false)}
      onPointerCancel={() => release(true)}
      onKeyDown={handleKeyDown}
      aria-pressed={flipped}
      aria-label={`${term.name}. Drag to move, press Enter to ${flipped ? "hide" : "show"} details`}
    >
      <span className="term-inner">
        <span className="term-face term-front">{term.label ?? term.name}</span>
        <span className="term-face term-back">
          <small>{term.detail ?? term.kind}</small>
          <strong>{term.name}</strong>
          <span>{term.note}</span>
        </span>
      </span>
      <span
        ref={(el) => registerPort(`${term.name}|top`, el)}
        className="term-port top"
        onPointerDown={(event) => event.stopPropagation()}
      />
      <span
        ref={(el) => registerPort(`${term.name}|bottom`, el)}
        className="term-port bottom"
        onPointerDown={(event) => {
          event.stopPropagation();
          event.preventDefault();
          onPortDown(term.name, event);
        }}
      />
    </div>
  );
}

type Link = { id: number; from: string; to: string };
type Draft = { fixed: string; target: string | null };
type Point = { x: number; y: number };

const TIP_GAP = 6;

function linkPaths(a: Point, b: Point) {
  // How far the line runs straight out of / into a dot. Short hops back up (as on a ring) get a
  // shallow curve so they do not make big loops; long climbs keep the original curve.
  const drop = b.y - a.y;
  const dy = drop >= 0 || drop < -150 ? Math.max(46, Math.abs(drop) * 0.5) : 26 + -drop * 0.08;
  const tip = { x: b.x, y: b.y - TIP_GAP };
  return {
    tip,
    main: `M${a.x} ${a.y}C${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${tip.x} ${tip.y}`,
    ghost: `M${a.x + 1.4} ${a.y + 1}C${a.x - 5} ${a.y + dy + 4} ${b.x + 5} ${b.y - dy - 3} ${tip.x + 1.2} ${tip.y + 0.8}`,
    arrow: `M${tip.x - 8} ${tip.y - 12}L${tip.x} ${tip.y + 1}L${tip.x + 7} ${tip.y - 13}`,
  };
}

function setAttr(el: Element | undefined, name: string, value: string) {
  if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
}

function paintLink(group: SVGGElement | null | undefined, a: Point | null, b: Point | null) {
  if (!group) return;
  if (!a || !b) {
    group.style.display = "none";
    return;
  }
  group.style.display = "";
  const p = linkPaths(a, b);
  const c = group.children;
  setAttr(c[0], "d", p.ghost);
  setAttr(c[1], "d", p.main);
  setAttr(c[2], "d", p.arrow);
  setAttr(c[3], "d", p.main);
  setAttr(c[4], "cx", String(p.tip.x));
  setAttr(c[4], "cy", String(p.tip.y - 4));
}

function Connections({
  links,
  hiddenId,
  wrongIds,
  rightIds,
  boundsRef,
  portsRef,
  draftRef,
  pointerRef,
  onDelete,
  onGrabEnd,
}: {
  links: Link[];
  hiddenId: number | null;
  wrongIds: ReadonlySet<number>;
  rightIds: ReadonlySet<number>;
  boundsRef: RefObject<HTMLDivElement | null>;
  portsRef: RefObject<Map<string, HTMLElement>>;
  draftRef: RefObject<Draft | null>;
  pointerRef: RefObject<Point>;
  onDelete: (id: number) => void;
  onGrabEnd: (link: Link, event: ReactPointerEvent<SVGCircleElement>) => void;
}) {
  const groups = useRef(new Map<number, SVGGElement>());
  const draftGroup = useRef<SVGGElement>(null);

  // Lines are repainted every frame straight from the magnets' real on-screen port
  // positions, so they follow drags, flips, resizes and the fly-in animation.
  useEffect(() => {
    let frame = 0;
    let lastTarget: string | null = null;

    const centerOf = (key: string, origin: DOMRect): Point | null => {
      const el = portsRef.current.get(key);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - origin.left, y: r.top + r.height / 2 - origin.top };
    };

    const tick = () => {
      const bounds = boundsRef.current;
      if (bounds) {
        const origin = bounds.getBoundingClientRect();
        const draft = draftRef.current;
        const hit: { name: string | null; point: Point | null } = { name: null, point: null };

        if (draft) {
          const pointer = {
            x: pointerRef.current.x - origin.left,
            y: pointerRef.current.y - origin.top,
          };
          let best = 30;
          portsRef.current.forEach((_el, key) => {
            if (!key.endsWith("|top")) return;
            const name = key.slice(0, -4);
            if (name === draft.fixed) return;
            const c = centerOf(key, origin);
            if (!c) return;
            const dist = Math.hypot(c.x - pointer.x, c.y - pointer.y);
            if (dist < best) {
              best = dist;
              hit.name = name;
              hit.point = c;
            }
          });
          draft.target = hit.name;
          paintLink(draftGroup.current, centerOf(`${draft.fixed}|bottom`, origin), hit.point ?? pointer);
        } else if (draftGroup.current) {
          draftGroup.current.style.display = "none";
        }

        if (hit.name !== lastTarget) {
          portsRef.current.forEach((el, key) =>
            el.classList.toggle("is-target", hit.name !== null && key === `${hit.name}|top`),
          );
          lastTarget = hit.name;
        }

        groups.current.forEach((group) => {
          paintLink(
            group,
            centerOf(`${group.dataset.from}|bottom`, origin),
            centerOf(`${group.dataset.to}|top`, origin),
          );
        });
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [boundsRef, portsRef, draftRef, pointerRef]);

  return (
    <svg className="link-layer" aria-hidden="true">
      <defs>
        <filter id="link-pen" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#link-pen)">
        {links
          .filter((link) => link.id !== hiddenId)
          .map((link) => (
            <g
              key={link.id}
              className={`link ${wrongIds.has(link.id) ? "is-wrong" : ""} ${rightIds.has(link.id) ? "is-right" : ""}`}
              data-id={link.id}
              data-from={link.from}
              data-to={link.to}
              ref={(el) => {
                if (el) groups.current.set(link.id, el);
                else groups.current.delete(link.id);
              }}
            >
              <path className="link-ghost" />
              <path className="link-main" />
              <path className="link-arrow" />
              <path
                className="link-hit"
                onDoubleClick={() => onDelete(link.id)}
                onClick={(event) => {
                  // On a touch screen a single tap removes the arrow.
                  if ((event.nativeEvent as PointerEvent).pointerType === "touch") onDelete(link.id);
                }}
              >
                <title>double-click to remove</title>
              </path>
              <circle
                className="link-handle"
                r="10"
                onPointerDown={(event) => onGrabEnd(link, event)}
                onDoubleClick={() => onDelete(link.id)}
              />
            </g>
          ))}
        <g ref={draftGroup} className="link is-draft" style={{ display: "none" }}>
          <path className="link-ghost" />
          <path className="link-main" />
          <path className="link-arrow" />
        </g>
      </g>
    </svg>
  );
}

export default function App() {
  // Keep only the id in state and look the pathway up on every render, so edits to the
  // data files show up immediately (Fast Refresh keeps state, which would hold stale data).
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = pathways.find((p) => p.id === selectedId) ?? null;
  const [phase, setPhase] = useState<Phase>("home");
  const [box, setBox] = useState<Box | null>(null);
  const [placedState, setPlaced] = useState<PlacedTerm[]>([]);
  // Refresh each magnet's text from the latest data while keeping its position.
  const placed = placedState.map((t) => {
    const fresh = selected?.terms.find((term) => term.name === t.name);
    return fresh ? { ...fresh, x: t.x, y: t.y, rotate: t.rotate, z: t.z, dx: t.dx, dy: t.dy } : t;
  });
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set());

  const slotRef = useRef<HTMLDivElement>(null);
  const fridgeRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const zCounter = useRef(20);

  const [links, setLinks] = useState<Link[]>([]);
  const [hiddenLinkId, setHiddenLinkId] = useState<number | null>(null);
  const [linking, setLinking] = useState(false);
  const portsRef = useRef(new Map<string, HTMLElement>());
  const draftRef = useRef<Draft | null>(null);
  const pointerRef = useRef<Point>({ x: 0, y: 0 });
  const dragAbort = useRef<AbortController | null>(null);
  const linkCounter = useRef(0);

  const [check, setCheck] = useState<{
    sig: string;
    status: "empty" | "wrong" | "missing" | "ok";
    message: string;
    wrongIds: number[];
    rightIds: number[];
    wrongNames: string[];
  } | null>(null);
  const colorTimer = useRef<number | undefined>(undefined);
  const [complete, setComplete] = useState(false);
  const [revealing, setRevealing] = useState(false);

  const registerPort = useCallback((key: string, el: HTMLElement | null) => {
    if (el) portsRef.current.set(key, el);
    else portsRef.current.delete(key);
  }, []);

  const cancelLinkDrag = useCallback(() => {
    dragAbort.current?.abort();
    dragAbort.current = null;
    draftRef.current = null;
    setHiddenLinkId(null);
    setLinking(false);
  }, []);

  // Drag the arrow end of a line: either a brand-new line pulled from a bottom dot,
  // or an existing line whose arrow end is being moved to a different top dot.
  const startLinkDrag = (
    fixed: string,
    event: { clientX: number; clientY: number },
    linkId: number | null,
    immediate: boolean,
  ) => {
    dragAbort.current?.abort();
    const controller = new AbortController();
    dragAbort.current = controller;
    const origin = { x: event.clientX, y: event.clientY };
    pointerRef.current = origin;
    let active = false;

    const activate = () => {
      active = true;
      draftRef.current = { fixed, target: null };
      if (linkId !== null) setHiddenLinkId(linkId);
      setLinking(true);
    };
    if (immediate) activate();

    window.addEventListener(
      "pointermove",
      (e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY };
        if (!active && Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > 4) activate();
      },
      { signal: controller.signal },
    );

    const finish = (commit: boolean) => {
      const target = draftRef.current?.target ?? null;
      cancelLinkDrag();
      if (!active || !commit || !target) return;
      setLinks((current) => {
        // Never allow two arrows between the same bottom dot and top dot.
        if (current.some((l) => l.id !== linkId && l.from === fixed && l.to === target)) {
          return linkId === null ? current : current.filter((l) => l.id !== linkId);
        }
        if (linkId !== null && current.some((l) => l.id === linkId && l.from === fixed && l.to === target)) {
          return current;
        }
        if (linkId === null) {
          linkCounter.current += 1;
          return [...current, { id: linkCounter.current, from: fixed, to: target }];
        }
        return current.map((l) => (l.id === linkId ? { ...l, to: target } : l));
      });
    };
    window.addEventListener("pointerup", () => finish(true), { signal: controller.signal });
    window.addEventListener("pointercancel", () => finish(false), { signal: controller.signal });
  };

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(colorTimer.current);
    };
  }, []);

  // The fridge fills the screen while a pathway is open, so lock page scroll.
  useEffect(() => {
    document.body.style.overflow = phase === "home" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const openPathway = (pathway: Pathway) => {
    if (phase !== "home") return;
    setSelectedId(pathway.id);
    setFlipped(new Set());
    setPhase("falling");

    // 1) magnets fall  2) fridge zooms to fill the screen  3) the how-to-play card appears
    // 4) pressing start scatters the term magnets in (see startPlaying)
    later(() => {
      const slot = slotRef.current?.getBoundingClientRect();
      if (!slot) return;
      setBox({ left: slot.left, top: slot.top, width: slot.width, height: slot.height });
      setPhase("zooming");
      requestAnimationFrame(() => requestAnimationFrame(() => setBox(expandedBox())));

      later(() => setPhase("briefing"), motionMs(ZOOM_MS + 60));
    }, motionMs(FALL_MS));
  };

  const scatterPlaced = (pathway: Pathway) => {
    const fridge = fridgeRef.current?.getBoundingClientRect();
    const width = fridge?.width ?? 800;
    const height = fridge?.height ?? 800;
    return scatterTerms(pathway.terms).map((term, index) => ({
      ...term,
      z: 20 + index,
      dx: width * 0.4 - (term.x / 100) * width,
      dy: height * 0.35 - (term.y / 100) * height,
    }));
  };

  const startPlaying = () => {
    if (phase !== "briefing" || !selected) return;
    setPlaced(scatterPlaced(selected));
    setPhase("open");
  };

  // Shuffle the magnets, wipe the arrows and flips, and start the pathway over.
  const restart = () => {
    if (!selected) return;
    cancelLinkDrag();
    window.clearTimeout(colorTimer.current);
    setComplete(false);
    setLinks([]);
    setCheck(null);
    setFlipped(new Set());
    setPlaced(scatterPlaced(selected));
  };

  // Tidy every magnet into an evenly spaced layout, then draw all of the correct arrows.
  const revealPathway = () => {
    const fridge = fridgeRef.current;
    if (!selected || !fridge) return;
    cancelLinkDrag();
    window.clearTimeout(colorTimer.current);
    setComplete(false);
    setCheck(null);
    setFlipped(new Set());
    setLinks([]);

    const area = fridge.getBoundingClientRect();
    const measure = (selector: string, fallback: { width: number; height: number }) => {
      const el = fridge.querySelector<HTMLElement>(selector);
      return el ? { width: el.offsetWidth, height: el.offsetHeight } : fallback;
    };
    const rect = measure(".term-position:not(.is-oval)", { width: 130, height: 60 });
    const oval = measure(".term-position.is-oval", { width: 100, height: 42 });
    const correct = correctLinks(selected);
    const positions = revealPositions(
      selected.terms,
      correct,
      { width: area.width, height: area.height },
      rect,
      oval,
      selected.ring,
      selected.diagram,
    );

    setRevealing(true);
    setPlaced((current) =>
      current.map((t) => {
        const spot = positions.get(t.name);
        return spot ? { ...t, x: spot.x, y: spot.y, rotate: 0 } : t;
      }),
    );
    // Draw the arrows once the magnets have slid into place.
    later(() => {
      setLinks(
        correct.map(([from, to]) => {
          linkCounter.current += 1;
          return { id: linkCounter.current, from, to };
        }),
      );
      setRevealing(false);
    }, motionMs(700));
  };

  const goBack = useCallback(() => {
    cancelLinkDrag();
    setFlipped(new Set());
    setCheck(null);
    setComplete(false);
    setPhase("closing");
    later(() => {
      const slot = slotRef.current?.getBoundingClientRect();
      if (slot) setBox({ left: slot.left, top: slot.top, width: slot.width, height: slot.height });
      later(() => {
        setPhase("home");
        setSelectedId(null);
        setBox(null);
        setPlaced([]);
        setLinks([]);
      }, motionMs(ZOOM_MS + 60));
    }, motionMs(260));
  }, [later, cancelLinkDrag]);

  useEffect(() => {
    if (phase !== "open" && phase !== "briefing") return;
    const handleResize = () => setBox(expandedBox());
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") goBack();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKey);
    };
  }, [phase, goBack]);

  const moveTerm = (name: string, x: number, y: number) =>
    setPlaced((current) => current.map((t) => (t.name === name ? { ...t, x, y } : t)));

  const raiseTerm = (name: string) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setPlaced((current) => current.map((t) => (t.name === name ? { ...t, z } : t)));
  };

  // A check result only applies to the exact set of arrows it was run on, so any change
  // to the arrows clears the red highlighting and the message.
  const linkSig = links.map((l) => `${l.id}:${l.from}>${l.to}`).join("|");
  const activeCheck = check && check.sig === linkSig ? check : null;
  const wrongIds = new Set(activeCheck?.wrongIds ?? []);
  const rightIds = new Set(activeCheck?.rightIds ?? []);
  const wrongNames = new Set(activeCheck?.wrongNames ?? []);

  const handleClear = () => {
    cancelLinkDrag();
    setLinks([]);
    setCheck(null);
  };

  const handleCheck = () => {
    if (!selected) return;
    const pairKey = (from: string, to: string) => `${from}>${to}`;
    const correct = correctLinks(selected);
    const correctSet = new Set(correct.map(([from, to]) => pairKey(from, to)));
    const drawn = new Set(links.map((l) => pairKey(l.from, l.to)));
    const wrongLinks = links.filter((l) => !correctSet.has(pairKey(l.from, l.to)));
    const missing = correct.filter(([from, to]) => !drawn.has(pairKey(from, to))).length;
    const plural = (n: number) => (n === 1 ? "" : "s");

    let status: "empty" | "wrong" | "missing" | "ok" = "ok";
    let message = "";
    if (links.length === 0) {
      status = "empty";
      message = "connect the magnets with arrows first";
    } else if (wrongLinks.length > 0) {
      status = "wrong";
      message = `${wrongLinks.length} arrow${plural(wrongLinks.length)} wrong — check the direction`;
    } else if (missing > 0) {
      status = "missing";
      message = `all correct so far — ${missing} arrow${plural(missing)} still missing`;
    }

    const sig = linkSig;
    if (status === "ok") {
      // Let the green arrows show for a moment, then congratulate.
      later(() => setComplete(true), 900);
    }
    setCheck({
      sig,
      status,
      message,
      wrongIds: wrongLinks.map((l) => l.id),
      rightIds: links.filter((l) => correctSet.has(pairKey(l.from, l.to))).map((l) => l.id),
      wrongNames: [...new Set(wrongLinks.flatMap((l) => [l.from, l.to]))],
    });

    // The red and green marks fade back to black after 5 seconds; the message stays.
    window.clearTimeout(colorTimer.current);
    colorTimer.current = window.setTimeout(() => {
      setCheck((current) =>
        current && current.sig === sig
          ? { ...current, wrongIds: [], rightIds: [], wrongNames: [] }
          : current,
      );
    }, 5000);

    const root = fridgeRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || wrongLinks.length === 0 || reduceMotion) return;
    const offsets = [
      [0, 0],
      [-4, 1],
      [4, -1],
      [-3, 1],
      [3, 0],
      [-2, 0],
      [0, 0],
    ];
    const ids = new Set(wrongLinks.map((l) => String(l.id)));
    const names = new Set(wrongLinks.flatMap((l) => [l.from, l.to]));
    const timing = { duration: 520, easing: "ease-in-out" };
    root.querySelectorAll<SVGGElement>(".link[data-id]").forEach((el) => {
      if (ids.has(el.dataset.id ?? "")) {
        el.animate(offsets.map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), timing);
      }
    });
    root.querySelectorAll<HTMLElement>(".term-position").forEach((el) => {
      if (names.has(el.dataset.name ?? "")) {
        el.animate(offsets.map(([x, y]) => ({ translate: `${x}px ${y}px` })), timing);
      }
    });
  };

  const floating =
    phase === "zooming" || phase === "briefing" || phase === "open" || phase === "closing";
  const introAway =
    phase === "falling" || phase === "zooming" || phase === "briefing" || phase === "open";

  return (
    <>
      <main className="page-shell">
        <section className="home-layout">
          <div className={`intro ${introAway ? "is-away" : ""}`}>
            <h1>
              Welcome to
              <br />
              <span className="strike-word">metabolic</span> magnetic
              <br />
              pathways
            </h1>
            <p className="intro-copy">
              Choose a pathway from the fridge.
              <br />
              Tap any magnet to begin.
            </p>
            <div className="scribble-arrow" aria-hidden="true">
              <span>pick one</span>
              <svg viewBox="0 0 150 82">
                <path d="M6 12c25 4 49 10 73 27 18 12 29 24 48 27" />
                <path d="m112 51 18 16-23 5" />
              </svg>
            </div>
          </div>

          <div className="fridge-wrap">
            <div className="fridge-slot" ref={slotRef}>
              <div
                ref={fridgeRef}
                className={[
                  "fridge",
                  phase === "falling" && "is-falling",
                  floating && "is-floating",
                  (phase === "zooming" || phase === "closing") && "is-animating",
                  phase === "closing" && "is-closing",
                  linking && "is-linking",
                  revealing && "is-revealing",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={floating && box ? box : undefined}
                aria-label="Pathway refrigerator"
              >
                <FridgeDrawing />

                {(phase === "home" || phase === "falling") &&
                  pathways.map((pathway, index) => (
                    <Magnet
                      key={pathway.id}
                      pathway={pathway}
                      index={index}
                      onClick={() => openPathway(pathway)}
                    />
                  ))}

                {(phase === "briefing" || phase === "open" || phase === "closing") && selected && (
                  <>
                    <div className="fridge-heading">
                      <h1>{selected.name}</h1>
                    </div>
                    {phase === "briefing" && <HowToPlay onStart={startPlaying} />}
                    {phase === "open" && complete && <CompleteModal onRestart={restart} />}
                    {placed.map((term, index) => (
                      <DraggableTerm
                        key={term.name}
                        term={term}
                        index={index}
                        flipped={flipped.has(term.name)}
                        wrong={wrongNames.has(term.name)}
                        boundsRef={fridgeRef}
                        onMove={moveTerm}
                        onRaise={raiseTerm}
                        onFlip={(name) =>
                          setFlipped((current) => {
                            const next = new Set(current);
                            if (!next.delete(name)) next.add(name);
                            return next;
                          })
                        }
                        registerPort={registerPort}
                        onPortDown={(name, event) => {
                          // A bottom dot can start several arrows (e.g. aldolase makes two
                          // products). Drag an arrow's end handle to re-aim an existing one.
                          startLinkDrag(name, event, null, true);
                        }}
                      />
                    ))}
                    <Connections
                      links={links}
                      hiddenId={hiddenLinkId}
                      wrongIds={wrongIds}
                      rightIds={rightIds}
                      boundsRef={fridgeRef}
                      portsRef={portsRef}
                      draftRef={draftRef}
                      pointerRef={pointerRef}
                      onDelete={(id) => setLinks((current) => current.filter((l) => l.id !== id))}
                      onGrabEnd={(link, event) => {
                        event.stopPropagation();
                        startLinkDrag(link.from, event, link.id, false);
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {(phase === "briefing" || phase === "open") && selected && (
        <div className="top-bar">
          <button className="back-magnet" onClick={goBack}>
            <span aria-hidden="true">←</span> back to fridge
          </button>
          {phase === "open" && (
            <>
              <button className="back-magnet check-magnet" onClick={handleCheck}>
                check
              </button>
              <button
                className="back-magnet check-magnet clear-magnet"
                onClick={handleClear}
                disabled={links.length === 0}
              >
                clear all
              </button>
              <button className="back-magnet check-magnet reveal-magnet" onClick={revealPathway}>
                reveal pathway
              </button>
            </>
          )}
          {activeCheck && activeCheck.status !== "ok" && (
            <p className={`check-note is-${activeCheck.status}`} role="status">
              {activeCheck.message}
            </p>
          )}
        </div>
      )}
    </>
  );
}
