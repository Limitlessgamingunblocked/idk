import type { Block, Media, Project } from "@/lib/projects";
import { vimeoSrc } from "@/lib/projects";

function Film({ id, ratio, title }: { id: string; ratio: number; title: string }) {
  return (
    <div className="pb-film" style={{ aspectRatio: String(ratio) }}>
      <iframe
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
        src={vimeoSrc(id)}
        title={`${title}, film`}
      />
    </div>
  );
}

function Still({ m, alt }: { m: Media; alt: string }) {
  const img = (
    <img
      alt={alt}
      decoding="async"
      height={m.h}
      loading="lazy"
      src={m.src}
      width={m.w}
    />
  );
  return m.href ? (
    <a href={m.href} rel="noopener" target="_blank">
      {img}
    </a>
  ) : (
    img
  );
}

export function ProjectBlock({ block, project }: { block: Block; project: Project }) {
  const t = project.title;
  switch (block.type) {
    case "video":
      return (
        <section className="pb-blk">
          <Film id={block.vimeo} ratio={block.ratio} title={t} />
        </section>
      );
    case "text":
      return (
        <section className={`pb-blk pb-txt pb-txt--${block.size}${block.align ? " pb-txt--center" : ""}`}>
          <p dangerouslySetInnerHTML={{ __html: block.html }} />
        </section>
      );
    case "columns":
      return (
        <section className={`pb-blk pb-cols${block.columns.length > 1 ? " pb-cols--multi" : ""}`}>
          {block.columns.map((c, ci) => (
            <div className="pb-col" key={ci} style={{ flex: `${c.width} 1 0` }}>
              {c.items.map((m, mi) =>
                m.vimeo ? (
                  <Film id={m.vimeo} key={mi} ratio={m.ratio ?? 16 / 9} title={t} />
                ) : (
                  <Still alt={t} key={mi} m={m} />
                ),
              )}
            </div>
          ))}
        </section>
      );
    case "feature":
      return (
        <section className="pb-blk pb-feature">
          <img alt={t} height={block.h} loading="lazy" src={block.src} width={block.w} />
          <div className="pb-feature__cap">
            <span>{block.label}</span>
            {block.caption}
          </div>
        </section>
      );
    case "stills":
      return (
        <section className="pb-blk pb-stills">
          {block.items.map((m, i) => (
            <figure key={m.src}>
              <figcaption>({i + 1})</figcaption>
              <Still alt={`${t}, still ${i + 1}`} m={m} />
            </figure>
          ))}
        </section>
      );
    case "poster":
      return (
        <section className="pb-blk pb-poster">
          <img alt={`${t}, poster`} height={block.h} loading="lazy" src={block.src} width={block.w} />
          <p dangerouslySetInnerHTML={{ __html: block.caption }} />
        </section>
      );
  }
}
