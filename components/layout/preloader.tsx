"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";

const DURATION = 2600;
const HOLD = 450;
const EASE = [0.76, 0, 0.24, 1] as const;

interface PreloaderProps {
  name: string;
  role: string;
  skills: string[];
  location: string;
  email: string;
  timezone: string;
  available: boolean;
}

/**
 * Intro screen: particle portrait, outlined/solid headline, HUD stats panel,
 * ticker and live local time. Shown on every load; skipped for reduced motion.
 */
export function Preloader(props: PreloaderProps) {
  const { name, role, skills, location, email, timezone, available } = props;
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const [time, setTime] = useState("--:--");
  const exitRef = useRef(false);
  const slotRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const finish = useCallback(() => {
    if (exitRef.current) return;
    exitRef.current = true;
    setCount(100);
    setVisible(false);
  }, []);

  // Decide whether to show, then drive the counter.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      exitRef.current = true;
      setVisible(false);
      return;
    }
    const start = performance.now();
    let raf = 0;
    let done: ReturnType<typeof setTimeout> | undefined;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else done = setTimeout(finish, HOLD);
    };
    raf = requestAnimationFrame(tick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  // Live clock in the owner's timezone.
  useEffect(() => {
    if (!visible) return;
    let fmt: Intl.DateTimeFormat;
    try {
      fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch {
      fmt = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [visible, timezone]);

  // Lock scrolling while the intro is up.
  useEffect(() => {
    if (!visible) {
      document.documentElement.style.overflow = "";
      lenis?.start();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();
  }, [visible, lenis]);

  const words = (role || "Developer").toUpperCase().split(/\s+/);
  const solid = words.length > 1 ? words.pop()! : words[0];
  const outline = words.length ? words.join(" ") : "CREATIVE";
  const city = (location || "").split(/[,·]/)[0].trim() || "Earth";
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const stack = skills.length ? skills : ["React", "Next.js", "Node.js"];
  const ticker = [
    ["Availability", available ? "Open to work" : "Booked"],
    ["Role", role],
    ["Based in", location],
    ["Stack", stack.join(" / ")],
    ["Status", "Shipping pixels"],
  ];

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading — ${count}%`}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.95, ease: EASE, delay: 0.25 }}
          className="bg-background text-foreground fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Grid + glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
            }}
          />
          <div
            aria-hidden
            className="bg-accent/25 pointer-events-none absolute -top-40 right-[10%] size-[36rem] rounded-full blur-[140px]"
          />
          <div
            aria-hidden
            className="bg-accent-secondary/15 pointer-events-none absolute -bottom-48 left-[5%] size-[30rem] rounded-full blur-[140px]"
          />

          {/* Particle portrait */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 opacity-35 md:opacity-100"
          >
            <ParticleFigure exitRef={exitRef} slotRef={slotRef} />
          </motion.div>

          <div className="container-page relative flex h-full flex-col justify-between py-5 md:py-7">
            {/* Top bar */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase"
            >
              <span className="flex items-center gap-3">
                <span className="font-heading text-base font-bold tracking-normal normal-case">
                  {initials}
                  <span className="text-accent">.</span>
                </span>
                <span className="text-muted hidden sm:inline">
                  / Portfolio — {new Date().getFullYear()}
                </span>
              </span>
              <button
                type="button"
                onClick={finish}
                className="border-border hover:border-accent hover:text-accent flex items-center gap-2 border px-3 py-1.5 transition-colors"
              >
                Skip <kbd className="text-muted font-mono">[Enter]</kbd>
              </button>
            </motion.div>

            {/* Middle */}
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <Line delay={0.2}>
                  <p className="text-muted mb-4 font-mono text-xs tracking-[0.25em] uppercase">
                    <span className="text-accent">●</span> Hello, I&apos;m {name}
                  </p>
                </Line>
                <h1 className="font-cond text-[clamp(3.6rem,11vw,10.5rem)] leading-[0.84] tracking-tight uppercase">
                  <Line delay={0.3}>
                    <span className="relative block font-light">
                      <span className="text-transparent [-webkit-text-stroke:1.5px_var(--fg)]">
                        {outline}
                      </span>
                      <span
                        aria-hidden
                        className="text-gradient absolute inset-0 transition-[clip-path] duration-150"
                        style={{ clipPath: `inset(0 ${100 - count}% 0 0)` }}
                      >
                        {outline}
                      </span>
                    </span>
                  </Line>
                  <Line delay={0.42}>
                    <span className="block font-bold">{solid}</span>
                  </Line>
                </h1>
                <Line delay={0.55}>
                  <p className="text-muted mt-6 font-mono text-xs tracking-[0.2em] uppercase sm:text-sm">
                    <span className="text-accent">[</span> {stack.join(" · ")}{" "}
                    <span className="text-accent">]</span>
                  </p>
                </Line>
              </div>

              {/* Figure slot: the dot illustration is centred here */}
              <div ref={slotRef} aria-hidden className="hidden h-[60vh] md:col-span-5 md:block" />
            </div>

            {/* Bottom */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="space-y-5"
            >
              <div className="border-border relative -mx-4 overflow-hidden border-y py-2.5 sm:mx-0">
                <div className="animate-marquee flex w-max gap-8 font-mono text-[11px] tracking-[0.18em] uppercase [animation-duration:28s]">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      className="flex shrink-0 items-center gap-8"
                    >
                      {ticker.map(([k, v]) => (
                        <span key={k} className="flex items-center gap-3 whitespace-nowrap">
                          <span className="border-accent/50 text-accent border px-1.5 py-0.5">
                            {k}
                          </span>
                          <span>{v}</span>
                          <span className="text-muted">✦</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-between gap-6 font-mono text-[11px] tracking-[0.15em] uppercase">
                <div>
                  <p className="text-muted">Wanna say hello?</p>
                  <p className="mt-1 tracking-normal normal-case sm:text-sm">{email}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted">Local time · {city}</p>
                  <p className="mt-1 tabular-nums sm:text-sm">{time}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  r: number;
  d: number;
  vx: number;
  vy: number;
  k: number;
  s: number;
}

/** Key colours used to paint the figure offscreen; each maps to a theme colour when drawn as dots. */
const KEYS = [
  [0, 0, 0], // 0 empty
  [60, 60, 60], // 1 backdrop disc + shadow
  [0, 255, 0], // 2 code lines
  [128, 128, 255], // 3 hoodie
  [255, 200, 150], // 4 face
  [255, 0, 0], // 5 hair
  [255, 255, 255], // 6 laptop
  [0, 0, 255], // 7 laptop logo
] as const;

/** Original illustration: hooded developer at a laptop in front of code lines (100×100 units). */
function paintFigure(o: CanvasRenderingContext2D, size: number) {
  const c = (k: number) => `rgb(${KEYS[k].join(",")})`;
  o.save();
  o.scale(size / 100, size / 100);
  o.fillStyle = c(0);
  o.fillRect(0, 0, 100, 100);
  // backdrop disc
  o.fillStyle = c(1);
  o.beginPath();
  o.arc(50, 45, 37, 0, Math.PI * 2);
  o.fill();
  // code lines (deterministic widths)
  o.fillStyle = c(2);
  const rows = [
    [18, 14, 6, 22, 8],
    [24, 10, 16, 12],
    [8, 26, 6, 18],
    [16, 8, 24, 10],
    [28, 12, 14],
    [10, 18, 8, 20],
    [22, 6, 26],
    [14, 20, 12, 8],
  ];
  rows.forEach((segs, i) => {
    const y = 22 + i * 5;
    let x = 20 + (i % 3) * 2;
    for (const w of segs) {
      if (x + w > 82) break;
      o.fillRect(x, y, w, 1.8);
      x += w + 3;
    }
  });
  // hoodie body + hood
  o.fillStyle = c(3);
  o.beginPath();
  o.moveTo(18, 88);
  o.bezierCurveTo(18, 66, 30, 58, 50, 58);
  o.bezierCurveTo(70, 58, 82, 66, 82, 88);
  o.closePath();
  o.fill();
  o.beginPath();
  o.ellipse(50, 47, 18, 19, 0, 0, Math.PI * 2);
  o.fill();
  // face
  o.fillStyle = c(4);
  o.beginPath();
  o.ellipse(50, 50, 11.5, 12.5, 0, 0, Math.PI * 2);
  o.fill();
  // hair
  o.fillStyle = c(5);
  o.beginPath();
  o.ellipse(50, 44, 12.5, 8, 0, Math.PI, 0);
  o.lineTo(62, 45);
  o.quadraticCurveTo(52, 41, 40, 46);
  o.closePath();
  o.fill();
  o.beginPath();
  o.moveTo(46, 37);
  o.quadraticCurveTo(44, 31, 50, 32);
  o.lineTo(49, 37);
  o.fill();
  // eyes + smile (holes)
  o.fillStyle = c(0);
  o.beginPath();
  o.arc(45.5, 51, 1.4, 0, Math.PI * 2);
  o.arc(54.5, 51, 1.4, 0, Math.PI * 2);
  o.fill();
  o.strokeStyle = c(0);
  o.lineWidth = 1.2;
  o.beginPath();
  o.arc(50, 54, 3, 0.2 * Math.PI, 0.8 * Math.PI);
  o.stroke();
  // laptop lid + base
  o.fillStyle = c(6);
  o.beginPath();
  o.roundRect(29, 63, 42, 23, 2.5);
  o.fill();
  o.fillRect(22, 86, 56, 3);
  // logo: </> made of strokes
  o.strokeStyle = c(7);
  o.lineWidth = 2;
  o.lineCap = "round";
  o.beginPath();
  o.moveTo(45, 70.5);
  o.lineTo(41, 74.5);
  o.lineTo(45, 78.5);
  o.moveTo(55, 70.5);
  o.lineTo(59, 74.5);
  o.lineTo(55, 78.5);
  o.moveTo(52, 69.5);
  o.lineTo(48, 79.5);
  o.stroke();
  // ground shadow
  o.fillStyle = c(1);
  o.beginPath();
  o.ellipse(50, 92, 32, 1.6, 0, 0, Math.PI * 2);
  o.fill();
  o.restore();
}

function nearestKey(r: number, g: number, b: number) {
  let best = 0;
  let bd = Infinity;
  KEYS.forEach(([kr, kg, kb], i) => {
    const d = (r - kr) ** 2 + (g - kg) ** 2 + (b - kb) ** 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  return best;
}

/** Dots fly in to form the developer figure, shimmer, react to the cursor and scatter on exit. */
function ParticleFigure({
  exitRef,
  slotRef,
}: {
  exitRef: React.RefObject<boolean>;
  slotRef: React.RefObject<HTMLDivElement | null>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const v = (n: string, f: string) => css.getPropertyValue(n).trim() || f;
    const fg = v("--fg", "#ededed");
    const accent = v("--accent", "#7c5cff");
    const accent2 = v("--accent-secondary", "#22d3ee");
    const muted = v("--muted", "#9a9aab");
    // key → [colour, radius factor, alpha]
    const look: [string, number, number][] = [
      ["", 0, 0],
      [muted, 0.22, 0.45],
      [accent2, 0.4, 1],
      [muted, 0.38, 0.9],
      [fg, 0.42, 1],
      [accent, 0.44, 1],
      [fg, 0.4, 0.95],
      [accent, 0.46, 1],
    ];
    const mouse = { x: -9999, y: -9999 };
    let ps: Particle[] = [];
    let W = 0;
    let H = 0;
    let box = { x: 0, y: 0, s: 0 };
    let born = 0;
    let exitAt = 0;
    let raf = 0;
    let cancelled = false;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = W >= 768;
      const S = wide ? Math.min(H * 0.66, W * 0.34) : Math.min(W, H) * 0.8;
      const slot = slotRef.current?.getBoundingClientRect();
      const cx = wide && slot?.width ? slot.left + slot.width / 2 - rect.left : W / 2;
      const step = Math.max(3.5, S / 100);
      const cols = Math.floor(S / step);
      box = { x: cx - (cols * step) / 2, y: H / 2 - (cols * step) / 2, s: cols * step };
      const off = document.createElement("canvas");
      off.width = off.height = cols;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      paintFigure(o, cols);
      const data = o.getImageData(0, 0, cols, cols).data;
      ps = [];
      for (let y = 0; y < cols; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const k = nearestKey(data[i], data[i + 1], data[i + 2]);
          if (!k) continue;
          const ang = Math.random() * Math.PI * 2;
          const dist = Math.max(W, H) * (0.5 + Math.random() * 0.6);
          ps.push({
            x: cx + Math.cos(ang) * dist,
            y: H / 2 + Math.sin(ang) * dist,
            tx: box.x + x * step + step / 2,
            ty: box.y + y * step + step / 2,
            r: Math.max(0.6, step * look[k][1] * (0.85 + Math.random() * 0.3)),
            d: Math.random() * 500 + (y / cols) * 600,
            vx: 0,
            vy: 0,
            k,
            s: Math.random() * Math.PI * 2,
          });
        }
      }
      born = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const draw = (now: number) => {
      if (cancelled) return;
      const t = now - born;
      let alpha = 1;
      if (exitRef.current) {
        if (!exitAt) {
          exitAt = now;
          const cx = box.x + box.s / 2;
          const cy = box.y + box.s / 2;
          for (const p of ps) {
            const a = Math.atan2(p.y - cy, p.x - cx) + (Math.random() - 0.5) * 0.6;
            const sp = 2 + Math.random() * 8;
            p.vx = Math.cos(a) * sp;
            p.vy = Math.sin(a) * sp - 1.5;
          }
        }
        alpha = Math.max(0, 1 - (now - exitAt) / 1100);
      }
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        if (exitAt) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 1.03;
          p.vy *= 1.03;
          continue;
        }
        if (t < p.d) continue;
        let gx = p.tx + Math.sin(now / 700 + p.s) * 0.5;
        let gy = p.ty + Math.cos(now / 900 + p.s) * 0.5;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const md = dx * dx + dy * dy;
        if (md < 6400) {
          const f = (6400 - md) / 6400;
          const m = Math.sqrt(md + 0.01);
          gx += (dx / m) * 40 * f;
          gy += (dy / m) * 40 * f;
        }
        p.x += (gx - p.x) * 0.075;
        p.y += (gy - p.y) * 0.075;
      }
      for (let k = 1; k < look.length; k++) {
        const [color, , a] = look[k];
        ctx.globalAlpha = a * alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (const p of ps) {
          if (p.k !== k || (!exitAt && t < p.d)) continue;
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      // code lines blink like a terminal cursor sweep
      if (!exitAt && box.s) {
        const sy = box.y + ((t / 2200) % 1) * box.s;
        const g = ctx.createLinearGradient(box.x, 0, box.x + box.s, 0);
        g.addColorStop(0, "transparent");
        g.addColorStop(0.5, accent);
        g.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = g;
        ctx.fillRect(box.x, sy, box.s, 1);
      }
      ctx.globalAlpha = 1;
      if (!exitAt || alpha > 0) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove);
    build();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [exitRef, slotRef]);

  return <canvas ref={ref} className="block size-full" />;
}
