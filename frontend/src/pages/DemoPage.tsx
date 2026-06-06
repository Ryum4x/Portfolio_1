import { useAuth } from "../context/AuthContext";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";
import { AuthPanel } from "../components/demo/AuthPanel";
import { TaskBoard } from "../components/demo/TaskBoard";

export function DemoPage() {
  const { isAuthenticated } = useAuth();
  const { locale } = useLocale();

  return (
    <div className="px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-2xl font-bold text-white">{t(locale, "section.demo")}</h1>
        <p className="mb-8 text-sm text-gray-500">
          {locale === "ja"
            ? "JWT認証 + REST API + React ダッシュボードのフルスタックデモ"
            : "Full-stack demo: JWT auth + REST API + React dashboard"}
        </p>

        {!isAuthenticated ? <AuthPanel /> : <TaskBoard />}
      </div>
    </div>
  );
}
