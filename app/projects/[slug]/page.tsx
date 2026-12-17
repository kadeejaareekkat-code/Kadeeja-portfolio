import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Pic from "@/components/Pic";
import { Mask, Reveal } from "@/components/Reveal";
import Gallery, { type GalItem } from "@/components/Gallery";
import ConceptEvolution from "@/components/ConceptEvolution";
import FloorStack, { type Layer } from "@/components/FloorStack";
import { Footer } from "@/components/Sections";
import { PROJECTS, categoryLabel, getProject, imageInfo, type Block } from "@/content/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const c = imageInfo(p.slug, p.cover);
  return {
    title: `${p.title} — ${p.subtitle}`,
    description: p.summary,
    openGraph: { title: `${p.title} — ${p.subtitle}`, description: p.summary, images: [{ url: c.w > 1280 ? `/projects/${p.slug}/${p.cover}-1280.webp` : c.src }] },
  };
}

function aestraLayers(): Layer[] {
  const a = imageInfo("aestra-skin-care-centre", "02-axo-ground-first");
  const b = imageInfo("aestra-skin-care-centre", "03-axo-second-third");
  return [
    { label: "G", name: "Ground floor", src: a.src, sx: 89, sy: 865, sw: 1634, sh: 868, imgW: a.w, imgH: a.h },
    { label: "01", name: "First floor", src: a.src, sx: 89, sy: 289, sw: 1634, sh: 550, imgW: a.w, imgH: a.h },
    { label: "02", name: "Second floor", src: b.src, sx: 40, sy: 995, sw: 1525, sh: 645, imgW: b.w, imgH: b.h },
    { label: "03", name: "Third floor", src: b.src, sx: 40, sy: 200, sw: 1530, sh: 640, imgW: b.w, imgH: b.h },
  ];
}

function BlockView({ b, slug, title, idx }: { b: Block; slug: string; title: string; idx: number }) {
  const head = (
    <div className="blk__head">
      <span className="blk__no num">{String(idx).padStart(2, "0")}</span>
      <h2 className="blk__title h3">{b.title}</h2>
      {b.intro && <p className="blk__intro">{b.intro}</p>}
    </div>
  );
  if (b.kind === "concept") {
    const i = imageInfo(slug, b.source);
    return (
      <section className="blk" aria-label={b.title}>
        {head}
        <ConceptEvolution src={i.src} w={i.w} h={i.h} stages={b.stages} title={b.title} layout={b.layout} />
      </section>
    );
  }
  if (b.kind === "floorstack") {
    return (
      <section className="blk" aria-label={b.title}>
        {head}
        <FloorStack layers={aestraLayers()} title={b.title} />
      </section>
    );
  }
  const items: GalItem[] = b.images.map((im) => {
    const i = imageInfo(slug, im.stem);
    return { src: i.src, srcSet: i.srcSet, w: i.w, h: i.h, alt: `${title} — ${im.caption}`, caption: im.caption, span: im.span ?? 12, fit: im.fit, ratio: im.ratio };
  });
  return (
    <section className="blk" aria-label={b.title}>
      {head}
      <Gallery items={items} label={b.title} />
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.title} — ${p.subtitle}`,
    description: p.summary,
    creator: { "@type": "Person", name: "Kadeeja KA" },
    image: `/projects/${p.slug}/${p.cover}.webp`,
  };
  return (
    <>
      <Nav />
      <main id="main" className="pagefade">
        <div className="wrap ph">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/#works">Selected works</Link><span>/</span><span className="no num">{p.number}</span>
          </nav>
          <div className="grid12 ph__grid">
            <div className="ph__title">
              <h1 className="h1" style={{ fontSize: "clamp(40px,6.6vw,104px)" }}>{p.title}</h1>
              <p className="sub">{p.subtitle}{p.location ? ` — ${p.location}` : ""}</p>
              <div className="ph__cats">{p.categories.map((c) => <span key={c}>{categoryLabel(c)}</span>)}</div>
            </div>
            <div className="ph__no" aria-hidden>{p.number}</div>
          </div>
          <div className="ph__hero">
            <Mask>
              <Pic slug={p.slug} stem={p.cover} alt={`${p.title} — ${p.subtitle}`} sizes="(min-width: 1520px) 1440px, 94vw" priority style={{ objectPosition: p.coverPosition }} />
            </Mask>
          </div>

          <div className="grid12 ov">
            <Reveal className="ov__txt">
              <p className="eyebrow"><span className="no">00</span> Project overview</p>
              {p.description.map((d, k) => <p key={k} className={k === 0 ? "lead" : "body"}>{d}</p>)}
            </Reveal>
            <Reveal as="dl" className="ov__facts" delay={80}>
              {p.facts.map((f) => (<div key={f.label + f.value}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
            </Reveal>
          </div>

          {p.blocks.map((b, k) => <BlockView key={k} b={b} slug={p.slug} title={p.title} idx={k + 1} />)}

          {p.role && (
            <section className="role" aria-label="Role and contribution">
              <p className="eyebrow" style={{ marginBottom: 16 }}><span className="no">{String(p.blocks.length + 1).padStart(2, "0")}</span> Role &amp; contribution</p>
              {p.role.lines.map((l) => <p key={l} className="lead">{l}</p>)}
              {p.role.source && <p className="cap" style={{ marginTop: 10 }}>Source: {p.role.source}</p>}
            </section>
          )}

          <nav className="pnav" aria-label="More projects">
            <Link href={`/projects/${prev.slug}`}><span className="k">← Previous · {prev.number}</span><span className="t">{prev.title}</span></Link>
            <Link href={`/projects/${next.slug}`}><span className="k">Next · {next.number} →</span><span className="t">{next.title}</span></Link>
          </nav>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
