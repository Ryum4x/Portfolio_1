import type { Profile } from "../types";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const { locale } = useLocale();
  const name = locale === "ja" ? profile.name_ja : profile.name_en;
  const title = locale === "ja" ? profile.title_ja : profile.title_en;
  const bio = locale === "ja" ? profile.bio_ja : profile.bio_en;

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sakura/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {profile.available_for_hire && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {t(locale, "hero.available")}
          </span>
        )}

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {name}
        </h1>
        <p className="mt-3 text-xl text-accent-light sm:text-2xl">{title}</p>
        <p className="mt-2 text-sm text-gray-500">{profile.location}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">{bio}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/demo"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-dark"
          >
            {t(locale, "hero.cta.demo")}
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-ink-700 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-accent/50 hover:text-white"
          >
            {t(locale, "hero.cta.contact")}
          </a>
          {profile.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-ink-700 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-accent/50 hover:text-white"
            >
              {t(locale, "hero.cta.github")}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
