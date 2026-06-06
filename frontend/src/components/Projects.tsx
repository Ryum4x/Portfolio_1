import type { Project } from "../types";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const { locale } = useLocale();

  return (
    <section className="px-4 py-16" id="projects">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-2xl font-bold text-white">{t(locale, "section.projects")}</h2>
        <div className="grid gap-6">
          {projects.map((project) => {
            const title = locale === "ja" ? project.title_ja : project.title_en;
            const description =
              locale === "ja" ? project.description_ja : project.description_en;

            return (
              <article
                key={project.id}
                className={`rounded-xl border p-6 transition ${
                  project.featured
                    ? "border-accent/40 bg-gradient-to-br from-accent/5 to-ink-900/80"
                    : "border-ink-700/50 bg-ink-900/50"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  {project.featured && (
                    <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent-light">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-2 text-gray-400">{description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-ink-800 px-2 py-0.5 text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      className="text-sm font-medium text-accent-light hover:underline"
                    >
                      Live →
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-400 hover:text-white"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
