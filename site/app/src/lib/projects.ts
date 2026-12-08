import data from "@/data/projects.json";

export type Media = { src?: string; w?: number; h?: number; href?: string; vimeo?: string; ratio?: number };

export type Block =
  | { type: "video"; vimeo: string; ratio: number }
  | { type: "text"; html: string; size: "small" | "large"; align?: "center" }
  | { type: "columns"; columns: { width: number; items: Media[] }[] }
  | { type: "feature"; src: string; w: number; h: number; caption: string; label: string }
  | { type: "stills"; items: { src: string; href: string; w: number; h: number }[] }
  | { type: "poster"; src: string; w: number; h: number; caption: string };

export type Kind = "Commercial" | "Film" | "Print";

export type Project = {
  slug: string;
  title: string;
  thumb: string;
  theme?: "dark";
  tint: string;
  tintInk: string;
  blocks: Block[];
};

export const site = data as unknown as {
  name: string;
  email: string;
  reel: string;
  url: string;
  projects: Project[];
};
export const projects: Project[] = site.projects;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function vimeoSrc(id: string): string {
  return `https://player.vimeo.com/video/${id}?byline=0&title=0&portrait=0&dnt=1`;
}

export function films(p: Project): string[] {
  const out: string[] = [];
  for (const b of p.blocks) {
    if (b.type === "video") out.push(b.vimeo);
    if (b.type === "columns") for (const c of b.columns) for (const m of c.items) if (m.vimeo) out.push(m.vimeo);
  }
  return out;
}

const FILMS = new Set(["tlt", "written-and-directed"]);

/** Commercial, Film (shorts and music videos) or Print (campaigns and stills with no film). */
export function kind(p: Project): Kind {
  if (FILMS.has(p.slug)) return "Film";
  return films(p).length === 0 ? "Print" : "Commercial";
}

export function detail(p: Project): string {
  const n = films(p).length;
  return n === 0 ? "Stills" : `${n} film${n > 1 ? "s" : ""}`;
}

export const KINDS: Kind[] = ["Commercial", "Film", "Print"];
export const KIND_LABEL: Record<Kind, string> = { Commercial: "Commercials", Film: "Films", Print: "Print" };
