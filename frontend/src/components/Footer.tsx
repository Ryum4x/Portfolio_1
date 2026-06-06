import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

export function Footer() {
  const { locale } = useLocale();

  return (
    <footer className="border-t border-ink-700/50 py-8 text-center text-sm text-gray-500">
      <p>{t(locale, "footer.built")}</p>
      <p className="mt-1">© {new Date().getFullYear()} Portfolio Tokyo</p>
    </footer>
  );
}
