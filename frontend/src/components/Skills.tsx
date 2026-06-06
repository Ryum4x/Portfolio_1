import type { Skill } from "../types";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

interface SkillsProps {
  skills: Skill[];
}

const categoryOrder = ["frontend", "backend", "devops", "other"] as const;

export function Skills({ skills }: SkillsProps) {
  const { locale } = useLocale();

  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: t(locale, `category.${cat}`),
    items: skills.filter((s) => s.category === cat),
  }));

  return (
    <section className="px-4 py-16" id="skills">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-2xl font-bold text-white">{t(locale, "section.skills")}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {grouped.map(
            (group) =>
              group.items.length > 0 && (
                <div
                  key={group.category}
                  className="rounded-xl border border-ink-700/50 bg-ink-900/50 p-5"
                >
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-md bg-ink-800 px-2.5 py-1 text-sm text-gray-300"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </div>
    </section>
  );
}
