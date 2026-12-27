import Image from "next/image";
import { projects } from "@/content/projects";

export default function ProjectFeature() {
  const project = projects.find((p) => p.published);
  if (!project) return null;
  const image = project.images[0];

  return (
    <section className="section light project-feature" id="proyek" aria-labelledby="proyek-title">
      <div className="site-container layout-grid project-grid">
        <div className="project-visual">
          <a
            className="phone-frame"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka demo ${project.title}`}
          >
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                width={390}
                height={800}
                className="phone-shot"
              />
            ) : null}
          </a>
        </div>
        <div className="project-copy">
          <p className="project-kind">{project.kind === "mandiri" ? "Proyek konsep mandiri" : project.kind === "simulasi" ? "Proyek simulasi" : "Proyek klien"}</p>
          <h2 id="proyek-title" className="type-h2 section-title">
            Jangan cuma baca, cobain.
          </h2>
          <p className="project-name type-h3">{project.title}</p>
          <p className="project-summary">{project.summary}</p>
          <div className="project-actions">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Coba demo
              </a>
            ) : null}
            <a href={`/proyek/${project.slug}`} className="btn btn-secondary">
              Baca ceritanya
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
