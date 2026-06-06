import { useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { useLocale } from "../context/LocaleContext";
import { t } from "../lib/i18n";

export function ContactForm() {
  const { locale } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.sendContact({ name, email, message });
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="px-4 py-16" id="contact">
      <div className="mx-auto max-w-xl">
        <h2 className="mb-8 text-2xl font-bold text-white">{t(locale, "section.contact")}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-gray-400">{t(locale, "contact.name")}</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-ink-700 bg-ink-900 px-4 py-2.5 text-white outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-400">{t(locale, "contact.email")}</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-ink-700 bg-ink-900 px-4 py-2.5 text-white outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-400">
              {t(locale, "contact.message")}
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-ink-700 bg-ink-900 px-4 py-2.5 text-white outline-none focus:border-accent"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-accent py-2.5 text-sm font-medium text-white transition hover:bg-accent-dark disabled:opacity-50"
          >
            {t(locale, "contact.send")}
          </button>
          {status === "success" && (
            <p className="text-sm text-emerald-400">{t(locale, "contact.success")}</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">{t(locale, "contact.error")}</p>
          )}
        </form>
      </div>
    </section>
  );
}
