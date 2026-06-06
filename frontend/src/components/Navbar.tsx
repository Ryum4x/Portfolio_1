import { Link, useLocation } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

export function Navbar() {
  const { locale, setLocale } = useLocale();
  const location = useLocation();

  const links = [
    { to: "/", label: t(locale, "nav.home") },
    { to: "/#projects", label: t(locale, "nav.projects") },
    { to: "/demo", label: t(locale, "nav.demo") },
    { to: "/#contact", label: t(locale, "nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink-700/50 bg-ink-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-semibold text-white">
          PT<span className="text-accent-light">.</span>
        </Link>

        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className={`text-sm transition-colors hover:text-accent-light ${
                location.pathname === link.to ? "text-accent-light" : "text-gray-400"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLocale("en")}
            className={`rounded px-2 py-1 text-xs font-medium transition ${
              locale === "en"
                ? "bg-accent text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLocale("ja")}
            className={`rounded px-2 py-1 text-xs font-medium transition ${
              locale === "ja"
                ? "bg-accent text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            日本語
          </button>
        </div>
      </nav>
    </header>
  );
}
