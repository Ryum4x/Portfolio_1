import type { AuthTokens, Profile, Project, Skill, Task, TaskStats } from "../types";

const API_URL = import.meta.env.VITE_API_URL || "/api";

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      message =
        data.detail ||
        data.message ||
        Object.values(data).flat().join(", ") ||
        message;
    } catch {
      // ignore parse errors
    }
    throw new ApiError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  getProfile: () => request<Profile>("/profile/"),
  getSkills: () => request<{ results?: Skill[] } | Skill[]>("/skills/").then(normalizeList),
  getProjects: () =>
    request<{ results?: Project[] } | Project[]>("/projects/").then(normalizeList),
  sendContact: (data: { name: string; email: string; message: string }) =>
    request("/contact/", { method: "POST", body: JSON.stringify(data) }),

  register: (data: { username: string; email: string; password: string }) =>
    request<{ id: number; username: string }>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (username: string, password: string) =>
    request<AuthTokens>("/auth/token/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  getTasks: (token: string) =>
    request<{ results?: Task[] } | Task[]>("/tasks/", {}, token).then(normalizeList),
  getTaskStats: (token: string) => request<TaskStats>("/tasks/stats/", {}, token),
  createTask: (
    token: string,
    data: { title: string; description?: string; status?: string }
  ) =>
    request<Task>("/tasks/", { method: "POST", body: JSON.stringify(data) }, token),
  updateTask: (
    token: string,
    id: number,
    data: Partial<{ title: string; description: string; status: string }>
  ) =>
    request<Task>(`/tasks/${id}/`, { method: "PATCH", body: JSON.stringify(data) }, token),
  deleteTask: (token: string, id: number) =>
    request<void>(`/tasks/${id}/`, { method: "DELETE" }, token),
};

function normalizeList<T>(data: { results?: T[] } | T[]): T[] {
  if (Array.isArray(data)) return data;
  return data.results ?? [];
}

export { ApiError };
