import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug && p.published);
  if (!project) notFound();
  const image = project.images[0];

  return (
    <article className="section">
      <div className="site-container">
        <p className="eyebrow"><Link href="/proyek" className="crumb-link">Proyek</Link></p>
        <p className="project-kind">{project.kind === "mandiri" ? "Proyek konsep mandiri" : project.kind === "simulasi" ? "Proyek simulasi" : "Proyek klien"}</p>
        <h1 className="type-h1 page-title">{project.title}</h1>
        <p className="page-lead">{project.summary}</p>

        <div className="detail-actions">
          {project.demoUrl ? <a href={project.demoUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Coba demo</a> : null}
          <Link href="/kontak" className="btn btn-secondary">Ngobrol soal proyek ini</Link>
        </div>

        {image ? (
          <div className="detail-shot-wrap">
            <div className="phone-frame detail-phone">
              <Image src={image.src} alt={image.alt} width={390} height={800} className="phone-shot" />
            </div>
          </div>
        ) : null}

        <div className="detail-grid">
          <section className="detail-block">
            <h2 className="type-h3 detail-heading">Masalah</h2>
            <p className="detail-text">{project.problem}</p>
          </section>
          <section className="detail-block">
            <h2 className="type-h3 detail-heading">Solusi</h2>
            <p className="detail-text">{project.solution}</p>
          </section>
          <section className="detail-block">
            <h2 className="type-h3 detail-heading">Keputusan desain</h2>
            <ul className="detail-list">
              {project.decisions.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </section>
          <section className="detail-block">
            <h2 className="type-h3 detail-heading">Teknologi</h2>
            <ul className="detail-tags">
              {project.stack.map((s) => <li key={s} className="detail-tag">{s}</li>)}
            </ul>
          </section>
          <section className="detail-block">
            <h2 className="type-h3 detail-heading">Yang belum ada</h2>
            <ul className="detail-list">
              {project.limits.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </section>
        </div>

        <div className="detail-cta">
          <h2 className="type-h2 section-title">Punya kebutuhan yang mirip?</h2>
          <p className="page-lead">Ceritakan konteksmu. Kita lihat bareng bentuk yang paling masuk akal.</p>
          <Link href="/kontak" className="btn btn-primary">Ngobrol yuk</Link>
        </div>
      </div>
    </article>
  );
}
