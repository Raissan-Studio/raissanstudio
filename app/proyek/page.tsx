import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Proyek",
  description: "Proyek yang bisa kamu coba dan pelajari ceritanya.",
};

export default function ProyekPage() {
  const published = projects.filter((p) => p.published);

  return (
    <section className="section">
      <div className="site-container">
        <p className="eyebrow">Proyek</p>
        <h1 className="type-h1 page-title">Jangan cuma baca, cobain.</h1>
        <p className="page-lead">Lihat hasilnya, coba demonya, lalu baca ceritanya.</p>

        <div className="project-list">
          {published.map((project) => {
            const image = project.images[0];
            return (
              <article key={project.slug} className="project-list-item">
                <a className="project-list-visual" href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka demo ${project.title}`}>
                  {image ? (
                    <Image src={image.src} alt={image.alt} width={390} height={800} className="project-list-shot" />
                  ) : null}
                </a>
                <div className="project-list-copy">
                  <p className="project-kind">{project.kind === "mandiri" ? "Proyek konsep mandiri" : project.kind === "simulasi" ? "Proyek simulasi" : "Proyek klien"}</p>
                  <h2 className="type-h2 project-list-title">{project.title}</h2>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-actions">
                    {project.demoUrl ? (
                      <a href={project.demoUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Coba demo</a>
                    ) : null}
                    <Link href={`/proyek/${project.slug}`} className="btn btn-secondary">Baca ceritanya</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
