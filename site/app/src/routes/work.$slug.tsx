import { Link, createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { Footer, Header } from "@/components/site/chrome";
import { Arrow } from "@/components/site/icons";
import { ProjectBlock } from "@/components/site/project-blocks";
import { detail, getProject, kind, projects, site } from "@/lib/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProject(loaderData.slug) : undefined;
    if (!p) return {};
    const title = `${p.title} | Hugo + Dean`;
    const description = `${p.title}, by Hugo and Dean.`;
    const url = `${site.url}/work/${p.slug}`;
    const image = `${site.url}${p.thumb}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const navigate = useNavigate();
  const project = getProject(slug) ?? projects[0];
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const flags = document.documentElement.dataset;
      if (flags.reel || flags.cinema) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(t.tagName)) return;
      if (e.key === "ArrowRight") void navigate({ to: "/work/$slug", params: { slug: next.slug } });
      else if (e.key === "ArrowLeft") void navigate({ to: "/work/$slug", params: { slug: prev.slug } });
      else if (e.key === "Escape") void navigate({ to: "/", hash: "work" });
      else return;
      window.scrollTo(0, 0);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [navigate, next.slug, prev.slug]);

  return (
    <div className={project.theme === "dark" ? "page page--dark" : "page"} key={project.slug}>
      <Header />
      <main className="project" id="main">
        <header className="project__head">
          <h1>{project.title}</h1>
          <div className="seg project__meta">
            <span className="seg__cell">
              {String(index + 1).padStart(2, "0")} / {projects.length}
            </span>
            <span className="seg__cell">{kind(project)}</span>
            <span className="seg__cell">{detail(project)}</span>
            <Link className="seg__cell" hash="work" to="/">
              All work
            </Link>
          </div>
        </header>
        <div className="project__body">
          {project.blocks.map((b, i) => (
            <ProjectBlock block={b} key={i} project={project} />
          ))}
        </div>
        <nav aria-label="More projects" className="pager">
          <Link className="pager__cell" params={{ slug: prev.slug }} to="/work/$slug">
            <span>Previous</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link className="pager__cell pager__cell--next" params={{ slug: next.slug }} to="/work/$slug">
            <span>Next</span>
            <strong>
              {next.title} <Arrow size={22} />
            </strong>
            <img alt="" loading="lazy" src={next.thumb} />
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
