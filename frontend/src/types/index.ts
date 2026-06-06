export type Locale = "en" | "ja";

export interface Profile {
  name_en: string;
  name_ja: string;
  title_en: string;
  title_ja: string;
  bio_en: string;
  bio_ja: string;
  location: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  resume_url: string;
  available_for_hire: boolean;
}

export interface Skill {
  id: number;
  name: string;
  category: "frontend" | "backend" | "devops" | "other";
  order: number;
}

export interface Project {
  id: number;
  title_en: string;
  title_ja: string;
  description_en: string;
  description_ja: string;
  tech_stack: string[];
  github_url: string;
  live_url: string;
  featured: boolean;
  order: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "todo" | "doing" | "done";
  owner: { id: number; username: string; email: string };
  created_at: string;
  updated_at: string;
}

export interface TaskStats {
  total: number;
  todo: number;
  doing: number;
  done: number;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
