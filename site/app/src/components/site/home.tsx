import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { KINDS, KIND_LABEL, detail, films, kind, projects, site } from "@/lib/projects";
import type { Kind } from "@/lib/projects";
import { openIndex } from "./chrome";
import { Arrow, Mark } from "./icons";

const no = (i: number) => String(i + 1).padStart(2, "0");

type Filter = Kind | "All";

/**
 * Every project on a slowly turning ring. Drag it, step it with the arrows,
 * or jump straight to a category or the full index.
 */
export function Hero({ onPick }: { onPick: (f: Filter) => void }) {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<(n: number) => void>(() => {});

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: projects.length, Commercial: 0, Film: 0, Print: 0 };
    for (const p of projects) c[kind(p)] += 1;
    return c;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;
    const cards = Array.from(ring.children) as HTMLElement[];
    const n = cards.length;
    const step = 360 / n;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let radius = 1000;
    let angle = 0;
    let v = 0;
    let snap: number | null = null;
    let dragging = false;
    let over = false;
    let last = 0;
    let moved = 0;
    let current = -1;
    let raf = 0;
    let lastY = window.scrollY;
    const hero = stage.closest<HTMLElement>(".hero");

    const layout = () => {
      const w = cards[0]?.offsetWidth ?? 300;
      radius = Math.round((w / 2 / Math.tan(Math.PI / n)) * 1.08);
      ring.style.setProperty("--r", `${radius}px`);
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      // Scrolling the page spins the ring and eases the hero back as the work slides over it.
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      const progress = Math.min(1, Math.max(0, y / Math.max(1, window.innerHeight)));
      hero?.style.setProperty("--hp", progress.toFixed(4));
      if (progress >= 1) return;
      if (!still && dy !== 0) {
        snap = null;
        v = Math.max(-2.4, Math.min(2.4, v + dy * 0.0045));
      }
      if (!dragging) {
        if (snap !== null) {
          angle += (snap - angle) * 0.12;
          if (Math.abs(snap - angle) < 0.02) {
            angle = snap;
            snap = null;
          }
        } else {
          angle += v;
          v *= 0.95;
          if (Math.abs(v) < 0.01 && !over && !still) angle += 0.03;
        }
      }
      ring.style.transform = `translateZ(${-radius}px) rotateY(${-angle}deg)`;
      for (let i = 0; i < n; i++) {
        const d = ((((i * step - angle) % 360) + 540) % 360) - 180;
        const c = Math.cos((d * Math.PI) / 180);
        const card = cards[i];
        card.style.opacity = c > 0 ? (0.18 + 0.82 * c * c * c).toFixed(3) : "0";
        card.style.pointerEvents = c > 0.4 ? "auto" : "none";
      }
      const idx = ((Math.round(angle / step) % n) + n) % n;
      if (idx !== current) {
        current = idx;
        setActive(idx);
      }
    };
    stepRef.current = (k: number) => {
      v = 0;
      snap = (Math.round(angle / step) + k) * step;
    };
    const pd = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      snap = null;
      last = e.clientX;
      moved = 0;
      v = 0;
    };
    const pm = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - last;
      last = e.clientX;
      moved += Math.abs(dx);
      v = -dx * 0.09;
      angle += v;
      if (moved > 6) stage.dataset.drag = "1";
    };
    const pu = () => {
      if (!dragging) return;
      dragging = false;
      window.setTimeout(() => delete stage.dataset.drag, 0);
    };
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    // A sideways swipe on a trackpad turns the ring too.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      snap = null;
      v = Math.max(-3, Math.min(3, v + e.deltaX * 0.01));
    };
    const enter = () => {
      over = true;
    };
    const leave = () => {
      over = false;
    };
    layout();
    stage.addEventListener("pointerdown", pd);
    window.addEventListener("pointermove", pm);
    window.addEventListener("pointerup", pu);
    window.addEventListener("pointercancel", pu);
    window.addEventListener("resize", layout);
    stage.addEventListener("click", click, true);
    stage.addEventListener("pointerenter", enter);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("wheel", wheel, { passive: false });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointermove", pm);
      window.removeEventListener("pointerup", pu);
      window.removeEventListener("pointercancel", pu);
      window.removeEventListener("resize", layout);
      stage.removeEventListener("click", click, true);
      stage.removeEventListener("pointerenter", enter);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("wheel", wheel);
    };
  }, []);

  const p = projects[active];
  return (
    <section aria-label="Selected work" className="hero">
      <h1 className="sr">Hugo + Dean</h1>
      <div className="orbit" ref={stageRef}>
        <div className="orbit__turn" ref={ringRef}>
          {projects.map((x, i) => (
            <Link
              className="orbit__card"
              draggable={false}
              key={x.slug}
              params={{ slug: x.slug }}
              style={{ "--i": i, "--n": projects.length } as CSSProperties}
              to="/work/$slug"
            >
              <img alt={x.title} draggable={false} loading={i < 6 || i > projects.length - 5 ? "eager" : "lazy"} src={x.thumb} />
            </Link>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="hero__cap">
        <span>
          {no(active)} / {projects.length}
        </span>
        <strong>
          <Mark className="dot" size={11} />
          {p.title}
        </strong>
        <span>
          {kind(p)}, {detail(p).toLowerCase()}
        </span>
      </p>
      <div className="hero__foot">
        <div className="hero__nav">
          <div aria-label="Step through the work" className="seg" role="group">
            <button aria-label="Previous project" className="seg__cell seg__cell--tool" onClick={() => stepRef.current(-1)} type="button">
              <Arrow className="flip" size={12} />
            </button>
            <button aria-label="Next project" className="seg__cell seg__cell--tool" onClick={() => stepRef.current(1)} type="button">
              <Arrow className="turn" size={12} />
            </button>
          </div>
          <div aria-label="Jump to" className="seg" role="group">
            {(["All", ...KINDS] as Filter[]).map((f) => (
              <button className="seg__cell" key={f} onClick={() => onPick(f)} type="button">
                {f === "All" ? "All work" : KIND_LABEL[f]} <i>{counts[f]}</i>
              </button>
            ))}
            <button className="seg__cell" onClick={openIndex} type="button">
              Index
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}



/** The full index: filter, search, list or grid, with footage that follows the pointer. */
export function Work({ filter, setFilter }: { filter: Filter; setFilter: (f: Filter) => void }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"list" | "grid">("list");
  const listRef = useRef<HTMLOListElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: projects.length, Commercial: 0, Film: 0, Print: 0 };
    for (const p of projects) c[kind(p)] += 1;
    return c;
  }, []);
  const q = query.trim().toLowerCase();
  const shown = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => (filter === "All" || kind(p) === filter) && (!q || p.title.toLowerCase().includes(q)));

  // "/" jumps to search.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key !== "/" || (t && /^(INPUT|TEXTAREA)$/.test(t.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  // Floating preview: still first, then the film itself after a beat.
  useEffect(() => {
    const list = listRef.current;
    const float = floatRef.current;
    const img = imgRef.current;
    if (!list || !float || !img) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let dwell = 0;
    let frame: HTMLIFrameElement | null = null;
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      float.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      tx = Math.min(e.clientX + 28, window.innerWidth - float.offsetWidth - 16);
      ty = e.clientY - float.offsetHeight / 2;
    };
    const clear = () => {
      window.clearTimeout(dwell);
      frame?.remove();
      frame = null;
    };
    const over = (e: PointerEvent) => {
      if (list.dataset.view === "grid") return;
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-thumb]");
      if (!row) return;
      const src = row.dataset.thumb;
      if (src && img.getAttribute("src") !== src) {
        img.setAttribute("src", src);
        clear();
        const film = row.dataset.film;
        if (film) {
          dwell = window.setTimeout(() => {
            const el = document.createElement("iframe");
            el.allow = "autoplay";
            el.tabIndex = -1;
            el.title = "";
            el.addEventListener("load", () => window.setTimeout(() => el.setAttribute("data-ready", "1"), 900));
            el.src = `https://player.vimeo.com/video/${film}?background=1&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&dnt=1`;
            float.appendChild(el);
            frame = el;
          }, 350);
        }
      }
      float.dataset.on = "1";
    };
    const leave = () => {
      float.dataset.on = "0";
      clear();
      img.removeAttribute("src");
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerover", over);
    list.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clear();
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerover", over);
      list.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section aria-labelledby="work-title" className="work" id="work">
      <div className="work__head">
        <h2 id="work-title">
          Work <sup>{shown.length}</sup>
        </h2>
        <div className="work__tools">
          <div aria-label="Filter" className="seg" role="group">
            {(["All", ...KINDS] as Filter[]).map((f) => (
              <button aria-pressed={filter === f} className="seg__cell" key={f} onClick={() => setFilter(f)} type="button">
                {f === "All" ? "All" : KIND_LABEL[f]} <i>{counts[f]}</i>
              </button>
            ))}
          </div>
          <label className="seg search">
            <span className="sr">Search projects</span>
            <input
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, or press /"
              ref={searchRef}
              type="search"
              value={query}
            />
          </label>
          <div aria-label="Layout" className="seg" role="group">
            <button aria-pressed={view === "list"} className="seg__cell" onClick={() => setView("list")} type="button">
              List
            </button>
            <button aria-pressed={view === "grid"} className="seg__cell" onClick={() => setView("grid")} type="button">
              Grid
            </button>
          </div>
        </div>
      </div>
      <ol className="rows" data-view={view} ref={listRef}>
        {shown.map(({ p, i }) => (
          <li key={p.slug}>
            <Link
              className="row"
              data-film={films(p)[0]}
              data-thumb={p.thumb}
              params={{ slug: p.slug }}
              to="/work/$slug"
            >
              <span className="row__no">{no(i)}</span>
              <img alt="" className="row__thumb" decoding="async" loading="lazy" src={p.thumb} />
              <span className="row__title">{p.title}</span>
              <span className="row__kind">{kind(p)}</span>
              <span className="row__detail">{detail(p)}</span>
              <Mark className="row__arrow" size={16} />
            </Link>
          </li>
        ))}
      </ol>
      {shown.length === 0 ? (
        <p className="work__empty">
          Nothing matches.{" "}
          <button
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
            type="button"
          >
            Show everything
          </button>
        </p>
      ) : null}
      <div aria-hidden="true" className="float" data-on="0" ref={floatRef}>
        <img alt="" ref={imgRef} />
      </div>
    </section>
  );
}

const CLIENTS = ["Smirnoff", "PlayStation", "BBC", "Mentos", "MINI", "Axe", "Planned Parenthood"];

/** Who the work was made for, set as a ruled table of names. */
export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="clients">
      <h2 id="clients-title">
        <Mark className="dot" size={11} />
        Made for
      </h2>
      <ul>
        {CLIENTS.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  );
}

/** The short film gets its own card, on its own green. */
export function Feature() {
  return (
    <section aria-labelledby="tlt-title" className="feature">
      <Link className="feature__poster" params={{ slug: "tlt" }} to="/work/$slug">
        <img alt="TLT: The Last Tree, film poster" loading="lazy" src="/assets/work/39653e2d72114d6e960c0f07f5dc8c81.jpg" />
      </Link>
      <div className="feature__copy">
        <p className="feature__label">
          <Mark className="dot" size={11} />
          Now showing
        </p>
        <h2 id="tlt-title">TLT: The Last Tree</h2>
        <p>
          A short film, 2024, 27 minutes. Mankind lives underground in gas masks, and an inmate at a supermax prison
          is brainwashed into stealing the last tree on Earth. Shot almost entirely with still photography.
        </p>
        <Link className="feature__cta" params={{ slug: "tlt" }} to="/work/$slug">
          Watch the film <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function contactHref(): string {
  return `mailto:${site.email}`;
}
