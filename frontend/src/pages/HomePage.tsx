import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Hero } from "../components/Hero";
import { Skills } from "../components/Skills";
import { Projects } from "../components/Projects";
import { ContactForm } from "../components/ContactForm";
import type { Profile, Project, Skill } from "../types";

export function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.getProfile(), api.getSkills(), api.getProjects()])
      .then(([p, s, pr]) => {
        setProfile(p);
        setSkills(s);
        setProjects(pr);
      })
      .catch(() => setError("Failed to load portfolio data. Is the API running?"));
  }, []);

  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Hero profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <ContactForm />
    </>
  );
}
