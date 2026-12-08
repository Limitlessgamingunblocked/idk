import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { KINDS, KIND_LABEL, kind, projects, site } from "@/lib/projects";
import { Mark, Moon } from "./icons";

const VIMEO = "https://player.vimeo.com";

/** Fire this to open the full index from anywhere on the page. */
export function openIndex(): void {
  window.dispatchEvent(new Event("hd:index"));
}

/** Boxed, segmented header: mark and menu on the left, tools on the right. */
export function Header() {
  const [dark, setDark] = useState(false);
  const [index, setIndex] = useState(false);
  const indexRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("hd-lights");
    } catch {
      saved = null;
    }
    if (saved === "off") setDark(true);
    const open = () => setIndex(true);
    window.addEventListener("hd:index", open);
    return () => window.removeEventListener("hd:index", open);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.dataset.lights = "off";
    else delete root.dataset.lights;
    try {
      window.localStorage.setItem("hd-lights", dark ? "off" : "on");
    } catch {
      // Private mode: the choice simply lasts for this visit.
    }
  }, [dark]);

  // The index behaves like a proper dialog: focus moves in, Tab stays inside,
  // Escape closes it, the page behind is inert, and focus returns to its opener.
  useEffect(() => {
    const layer = indexRef.current;
    if (!index || !layer) return;
    const root = document.documentElement;
    const opener = document.activeElement as HTMLElement | null;
    const behind = Array.from(document.querySelectorAll<HTMLElement>(".bar, #main, .foot"));
    root.dataset.reel = "1";
    for (const el of behind) el.inert = true;
    const focusables = () => Array.from(layer.querySelectorAll<HTMLElement>("a[href], button"));
    const timer = window.setTimeout(() => focusables()[0]?.focus(), 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIndex(false);
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", key);
      for (const el of behind) el.inert = false;
      delete root.dataset.reel;
      opener?.focus?.();
    };
  }, [index]);

  // The mark turns with the scroll.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      root.style.setProperty("--spin", `${(window.scrollY * 0.25).toFixed(1)}deg`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <nav aria-label="Main" className="seg">
          <Link aria-label="Hugo and Dean, home" className="seg__cell seg__cell--mark" to="/">
            <Mark size={16} />
          </Link>
          <Link className="seg__cell" hash="work" to="/">
            Work
          </Link>
          <button aria-haspopup="dialog" className="seg__cell" onClick={() => setIndex(true)} type="button">
            Index
          </button>
          <a className="seg__cell" href={`mailto:${site.email}`}>
            Contact
          </a>
        </nav>
        <div aria-label="Tools" className="seg" role="group">
          <button
            aria-label="Lights off"
            aria-pressed={dark}
            className="seg__cell seg__cell--tool"
            onClick={() => setDark(!dark)}
            title="Lights"
            type="button"
          >
            <Moon />
          </button>
        </div>
      </header>

      <div
        aria-hidden={!index}
        aria-label="Index of all work"
        aria-modal={index || undefined}
        className="index"
        data-open={index ? "1" : "0"}
        ref={indexRef}
        role="dialog"
      >
        <div className="index__bar">
          <span>
            <Mark className="dot" size={14} />
            Index, {projects.length} projects
          </span>
          <button className="seg__cell index__close" onClick={() => setIndex(false)} tabIndex={index ? 0 : -1} type="button">
            Close
          </button>
        </div>
        <div className="index__cols">
          {KINDS.map((k) => (
            <section key={k}>
              <h2>{KIND_LABEL[k]}</h2>
              <ol>
                {projects.map((p, i) =>
                  kind(p) === k ? (
                    <li key={p.slug}>
                      <Link
                        onClick={() => setIndex(false)}
                        params={{ slug: p.slug }}
                        tabIndex={index ? 0 : -1}
                        to="/work/$slug"
                      >
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        {p.title}
                      </Link>
                    </li>
                  ) : null,
                )}
              </ol>
            </section>
          ))}
        </div>
      </div>

    </>
  );
}

// Runs inline, before the first paint: measures the header mark and tells the
// stylesheet where the screen-sized mark has to land. No hydration needed.
const INTRO_SCRIPT = `(function(){try{var d=document.documentElement,m=document.querySelector(".seg__cell--mark svg");if(!m||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=m.getBoundingClientRect(),w=d.clientWidth,h=d.clientHeight,D=Math.ceil(Math.hypot(w,Math.max(h,window.innerHeight))*1.08),s=d.style;s.setProperty("--intro-d",D+"px");s.setProperty("--intro-l",(w-D)/2+"px");s.setProperty("--intro-t",(h-D)/2+"px");s.setProperty("--intro-x",r.left+r.width/2-w/2+"px");s.setProperty("--intro-y",r.top+r.height/2-h/2+"px");s.setProperty("--intro-s",String(r.width/D));d.dataset.intro="play"}catch(e){}})()`;

let introDone = false;

/**
 * Opening beat: the mark fills the screen, then settles into the header.
 * It plays once per page load, on the home page only, in plain CSS on top of
 * the already-rendered page, so nothing waits on it.
 */
export function Intro() {
  const [show] = useState(() => !introDone);
  useEffect(() => {
    introDone = true;
  }, []);
  if (!show) return null;
  return (
    <>
      <div aria-hidden="true" className="intro">
        <Mark size={16} />
      </div>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
    </>
  );
}

/** Giant wordmark, then the practical bits in ruled columns. */
export function Footer() {
  return (
    <footer className="foot">
      <p aria-hidden="true" className="foot__word">
        Hugo <Mark className="foot__mark" size={64} /> Dean
      </p>
      <div className="foot__grid">
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <h2>Work</h2>
          <Link hash="work" to="/">
            All {projects.length} projects
          </Link>
          <Link params={{ slug: "tlt" }} to="/work/$slug">
            TLT, the short film
          </Link>
        </div>
        <div>
          <h2>Index</h2>
          <button onClick={openIndex} type="button">
            Every project, by type
          </button>
        </div>
        <div className="foot__top">
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

/**
 * Cinema mode, mounted once: dims the page around whichever film is playing.
 */
export function Fx() {
  useEffect(() => {
    const root = document.documentElement;
    let active: HTMLIFrameElement | null = null;
    let exitTimer = 0;
    const frames = () => Array.from(document.querySelectorAll<HTMLIFrameElement>(".pb-film iframe"));
    const post = (f: HTMLIFrameElement, method: string, value?: string) => {
      try {
        f.contentWindow?.postMessage(JSON.stringify(value ? { method, value } : { method }), VIMEO);
      } catch {
        // Not a Vimeo player yet; the load listener retries.
      }
    };
    const subscribe = (f: HTMLIFrameElement) => {
      for (const ev of ["play", "pause", "ended"]) post(f, "addEventListener", ev);
    };
    const exit = () => {
      window.clearTimeout(exitTimer);
      delete root.dataset.cinema;
      const film = active?.closest<HTMLElement>(".pb-film");
      if (film) {
        delete film.dataset.playing;
        film.style.removeProperty("--cine");
      }
      active = null;
    };
    const enter = (f: HTMLIFrameElement) => {
      window.clearTimeout(exitTimer);
      if (active === f) return;
      exit();
      const film = f.closest<HTMLElement>(".pb-film");
      if (!film) return;
      active = f;
      const r = film.getBoundingClientRect();
      const scale = Math.min((window.innerWidth * 0.94) / r.width, (window.innerHeight * 0.9) / r.height, 1.5);
      film.style.setProperty("--cine", Math.max(1, scale).toFixed(3));
      film.dataset.playing = "1";
      root.dataset.cinema = "1";
      film.scrollIntoView({ block: "center", behavior: "smooth" });
    };
    const message = (e: MessageEvent) => {
      if (e.origin !== VIMEO) return;
      let data: { event?: string } | null = null;
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      const f = frames().find((x) => x.contentWindow === e.source);
      if (!f || !data?.event) return;
      if (data.event === "ready") subscribe(f);
      else if (data.event === "play") enter(f);
      else if ((data.event === "pause" || data.event === "ended") && f === active) {
        window.clearTimeout(exitTimer);
        exitTimer = window.setTimeout(exit, 350);
      }
    };
    const loaded = (e: Event) => {
      const t = e.target;
      if (t instanceof HTMLIFrameElement && t.closest(".pb-film")) subscribe(t);
    };
    const lights = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest(".cine")) return;
      if (active) post(active, "pause");
      exit();
    };
    frames().forEach(subscribe);
    window.addEventListener("message", message);
    document.addEventListener("load", loaded, true);
    document.addEventListener("click", lights);
    return () => {
      exit();
      window.removeEventListener("message", message);
      document.removeEventListener("load", loaded, true);
      document.removeEventListener("click", lights);
    };
  }, []);
  return <div aria-hidden="true" className="cine" />;
}
