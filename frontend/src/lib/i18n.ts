import type { Locale } from "../types";

type TranslationKey =
  | "nav.home"
  | "nav.projects"
  | "nav.demo"
  | "nav.contact"
  | "hero.available"
  | "hero.cta.demo"
  | "hero.cta.contact"
  | "hero.cta.github"
  | "section.skills"
  | "section.projects"
  | "section.contact"
  | "section.demo"
  | "contact.name"
  | "contact.email"
  | "contact.message"
  | "contact.send"
  | "contact.success"
  | "contact.error"
  | "demo.login"
  | "demo.register"
  | "demo.logout"
  | "demo.username"
  | "demo.password"
  | "demo.email"
  | "demo.newTask"
  | "demo.title"
  | "demo.description"
  | "demo.add"
  | "demo.stats"
  | "demo.empty"
  | "status.todo"
  | "status.doing"
  | "status.done"
  | "footer.built"
  | "category.frontend"
  | "category.backend"
  | "category.devops"
  | "category.other";

const translations: Record<Locale, Record<TranslationKey, string>> = {
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.demo": "Live Demo",
    "nav.contact": "Contact",
    "hero.available": "Open to junior roles in Tokyo",
    "hero.cta.demo": "Try Live Demo",
    "hero.cta.contact": "Get in Touch",
    "hero.cta.github": "View on GitHub",
    "section.skills": "Skills",
    "section.projects": "Projects",
    "section.contact": "Contact",
    "section.demo": "TaskFlow — Live API Demo",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.success": "Message sent! I'll get back to you soon.",
    "contact.error": "Failed to send. Please try again.",
    "demo.login": "Log In",
    "demo.register": "Register",
    "demo.logout": "Log Out",
    "demo.username": "Username",
    "demo.password": "Password",
    "demo.email": "Email",
    "demo.newTask": "New Task",
    "demo.title": "Title",
    "demo.description": "Description",
    "demo.add": "Add Task",
    "demo.stats": "Your tasks",
    "demo.empty": "No tasks yet. Create one above!",
    "status.todo": "To Do",
    "status.doing": "In Progress",
    "status.done": "Done",
    "footer.built": "Built with React, TypeScript, Django REST, Docker",
    "category.frontend": "Frontend",
    "category.backend": "Backend",
    "category.devops": "DevOps",
    "category.other": "Other",
  },
  ja: {
    "nav.home": "ホーム",
    "nav.projects": "プロジェクト",
    "nav.demo": "ライブデモ",
    "nav.contact": "お問い合わせ",
    "hero.available": "東京のジュニアポジション募集中",
    "hero.cta.demo": "ライブデモを試す",
    "hero.cta.contact": "お問い合わせ",
    "hero.cta.github": "GitHubを見る",
    "section.skills": "スキル",
    "section.projects": "プロジェクト",
    "section.contact": "お問い合わせ",
    "section.demo": "TaskFlow — ライブAPIデモ",
    "contact.name": "お名前",
    "contact.email": "メール",
    "contact.message": "メッセージ",
    "contact.send": "送信",
    "contact.success": "送信しました。折り返しご連絡します。",
    "contact.error": "送信に失敗しました。もう一度お試しください。",
    "demo.login": "ログイン",
    "demo.register": "新規登録",
    "demo.logout": "ログアウト",
    "demo.username": "ユーザー名",
    "demo.password": "パスワード",
    "demo.email": "メール",
    "demo.newTask": "新しいタスク",
    "demo.title": "タイトル",
    "demo.description": "説明",
    "demo.add": "追加",
    "demo.stats": "タスク数",
    "demo.empty": "タスクがありません。上から追加してください。",
    "status.todo": "未着手",
    "status.doing": "進行中",
    "status.done": "完了",
    "footer.built": "React · TypeScript · Django REST · Docker で構築",
    "category.frontend": "フロントエンド",
    "category.backend": "バックエンド",
    "category.devops": "DevOps",
    "category.other": "その他",
  },
};

export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key];
}
