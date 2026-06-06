import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import { useLocale } from "../../context/LocaleContext";
import { t } from "../../lib/i18n";
import type { Task, TaskStats } from "../../types";

const columns = ["todo", "doing", "done"] as const;

export function TaskBoard() {
  const { token, username, logout } = useAuth();
  const { locale } = useLocale();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [taskList, taskStats] = await Promise.all([
        api.getTasks(token),
        api.getTaskStats(token),
      ]);
      setTasks(taskList);
      setStats(taskStats);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !title.trim()) return;
    await api.createTask(token, { title, description, status: "todo" });
    setTitle("");
    setDescription("");
    load();
  };

  const handleStatusChange = async (task: Task, status: string) => {
    if (!token) return;
    await api.updateTask(token, task.id, { status });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!token) return;
    await api.deleteTask(token, id);
    load();
  };

  if (loading && tasks.length === 0) {
    return <p className="text-center text-gray-500">Loading...</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">
            {t(locale, "demo.stats")}: {username}
          </p>
          {stats && (
            <p className="text-xs text-gray-600">
              {stats.total} total · {stats.todo} todo · {stats.doing} doing · {stats.done}{" "}
              done
            </p>
          )}
        </div>
        <button
          onClick={logout}
          className="rounded-lg border border-ink-700 px-3 py-1.5 text-xs text-gray-400 hover:text-white"
        >
          {t(locale, "demo.logout")}
        </button>
      </div>

      <form onSubmit={handleAdd} className="mb-8 rounded-xl border border-ink-700/50 bg-ink-900/50 p-4">
        <p className="mb-3 text-sm font-medium text-white">{t(locale, "demo.newTask")}</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            required
            placeholder={t(locale, "demo.title")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-white outline-none focus:border-accent"
          />
          <input
            placeholder={t(locale, "demo.description")}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="flex-1 rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-white outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            {t(locale, "demo.add")}
          </button>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => (
          <div key={col} className="rounded-xl border border-ink-700/50 bg-ink-900/30 p-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              {t(locale, `status.${col}`)}
            </h3>
            <div className="space-y-2">
              {tasks
                .filter((task) => task.status === col)
                .map((task) => (
                  <div
                    key={task.id}
                    className="rounded-lg border border-ink-700 bg-ink-950 p-3"
                  >
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    {task.description && (
                      <p className="mt-1 text-xs text-gray-500">{task.description}</p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {columns
                        .filter((s) => s !== task.status)
                        .map((s) => (
                          <button
                            key={s}
                            onClick={() => handleStatusChange(task, s)}
                            className="rounded bg-ink-800 px-2 py-0.5 text-xs text-gray-400 hover:text-white"
                          >
                            → {t(locale, `status.${s}`)}
                          </button>
                        ))}
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="rounded bg-red-900/30 px-2 py-0.5 text-xs text-red-400 hover:text-red-300"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <p className="mt-6 text-center text-sm text-gray-500">{t(locale, "demo.empty")}</p>
      )}
    </div>
  );
}
