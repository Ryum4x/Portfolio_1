import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocale } from "../../context/LocaleContext";
import { t } from "../../lib/i18n";

export function AuthPanel() {
  const { login, register } = useAuth();
  const { locale } = useLocale();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(username, password);
      } else {
        await register(username, email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-ink-700/50 bg-ink-900/50 p-6">
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setMode("login")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
            mode === "login" ? "bg-accent text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          {t(locale, "demo.login")}
        </button>
        <button
          onClick={() => setMode("register")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
            mode === "register" ? "bg-accent text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          {t(locale, "demo.register")}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs text-gray-500">{t(locale, "demo.username")}</label>
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-white outline-none focus:border-accent"
          />
        </div>
        {mode === "register" && (
          <div>
            <label className="mb-1 block text-xs text-gray-500">{t(locale, "demo.email")}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-white outline-none focus:border-accent"
            />
          </div>
        )}
        <div>
          <label className="mb-1 block text-xs text-gray-500">{t(locale, "demo.password")}</label>
          <input
            required
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-white outline-none focus:border-accent"
          />
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-accent py-2 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-50"
        >
          {mode === "login" ? t(locale, "demo.login") : t(locale, "demo.register")}
        </button>
      </form>
    </div>
  );
}
