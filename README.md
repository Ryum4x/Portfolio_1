# Portfolio Tokyo

A bilingual (EN/JP) full-stack developer portfolio built for **Tokyo startup junior dev roles**.

It showcases your stack — **React, TypeScript, Django REST, JWT APIs, Docker, Render** — with a live interactive demo recruiters can try in 30 seconds.

---

## Why this works for Tokyo startups

| What recruiters check | What this project shows |
|---|---|
| Can you ship full-stack? | React frontend + Django REST backend |
| Do you understand APIs? | JWT auth, CRUD, stats endpoint, pagination |
| Production awareness? | Docker, health checks, env config, CORS |
| Communication | Bilingual EN/JP UI (huge plus in Tokyo) |
| Can they try it live? | `/demo` — register, login, manage tasks |

---

## Project structure

```
Portfolio_tokyo/
├── backend/          # Django REST API
│   ├── portfolio/    # Profile, skills, projects, contact
│   └── tasks/        # TaskFlow demo (JWT + CRUD)
├── frontend/         # React + TypeScript + Tailwind
├── docker-compose.yml
└── render.yaml       # One-click Render deploy
```

### API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health/` | Health check |
| GET | `/api/profile/` | Portfolio profile |
| GET | `/api/skills/` | Skills list |
| GET | `/api/projects/` | Projects list |
| POST | `/api/contact/` | Contact form |
| POST | `/api/auth/register/` | Demo user registration |
| POST | `/api/auth/token/` | JWT login |
| GET/POST | `/api/tasks/` | Task CRUD (auth required) |
| GET | `/api/tasks/stats/` | Task statistics |

---

## Quick start (local)

### Option A — Docker (recommended)

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/health/

### Option B — Manual

**Backend:**

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed_portfolio
python manage.py runserver
```

**Frontend:**

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173

---

## Customize for yourself

1. **Edit seed data** — `backend/portfolio/management/commands/seed_portfolio.py`
   - Replace name, email, GitHub, LinkedIn, bio (EN + JA)
   - Adjust skills and project descriptions

2. **Re-run seed** after editing:
   ```bash
   python manage.py seed_portfolio
   ```

3. **Or use Django admin** — create a superuser and edit via `/admin/`

---

## Deploy to Render

1. Push this repo to GitHub
2. In Render: **New → Blueprint** → connect repo (uses `render.yaml`)
3. Set environment variables:
   - `ALLOWED_HOSTS` → your API URL (e.g. `portfolio-api.onrender.com`)
   - `CORS_ALLOWED_ORIGINS` → your frontend URL (e.g. `https://portfolio-web.onrender.com`)
4. Update `render.yaml` rewrite destination to match your API service URL

---

## Tokyo job hunting tips

### Where to apply (startups)

- **[Wantedly](https://www.wantedly.com)** — most popular for startups; many junior-friendly
- **[Green](https://www.green-japan.com)** — strong for dev roles
- **[LinkedIn](https://linkedin.com)** — filter: Tokyo, entry level, startup
- **[TokyoDev](https://www.tokyodev.com)** — English-friendly tech jobs
- **[Findy](https://findy-code.io)** — skill-based matching (Japanese)

### What to put on your resume / Wantedly profile

```
Portfolio: https://your-deployed-url.com
GitHub:    https://github.com/yourusername/portfolio-tokyo

Highlight:
- Built full-stack portfolio with React/TS + Django REST + JWT
- Deployed with Docker on Render
- Bilingual EN/JP interface
- Live API demo: /demo
```

### Interview talking points (use this project)

1. **"Walk me through your project"**
   > "It's a portfolio site backed by a Django REST API. The frontend is React with TypeScript. The `/demo` page is a task board that uses JWT authentication — register, get a token, CRUD tasks via REST. I containerized both services and deployed on Render."

2. **"Why JWT?"**
   > "Stateless auth scales better for API-first apps. The frontend stores the access token and sends it in the Authorization header."

3. **"How did you handle CORS?"**
   > "django-cors-headers with explicit allowed origins from environment variables — no wildcard in production."

### Japanese phrases for interviews (memorize these)

| English | Japanese |
|---------|----------|
| I'm looking for a junior developer role | ジュニアエンジニアのポジションを探しています |
| I can build APIs with Django | DjangoでAPIを開発できます |
| I have experience with React and TypeScript | ReactとTypeScriptの経験があります |
| I deployed using Docker | Dockerを使ってデプロイしました |
| I'd like to learn and grow with the team | チームと一緒に学びながら成長したいです |

### Before applying — checklist

- [ ] Replace placeholder name/email/GitHub in seed data
- [ ] Deploy live demo (Render free tier works)
- [ ] Add live URL + GitHub link to resume and Wantedly
- [ ] Record a 60-second Loom/demo GIF of the `/demo` flow
- [ ] Write README in your own words (recruiters read GitHub)
- [ ] Fix `Japanese (N3+)` skill to your actual level

---

## Tech stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router

**Backend:** Django 5, Django REST Framework, SimpleJWT, PostgreSQL, WhiteNoise

**DevOps:** Docker, Docker Compose, Render

---

## License

MIT — use freely for your job search.

---

## 日本語

### このプロジェクトについて

東京のスタートアップ向けジュニア開発者ポートフォリオです。
React + TypeScript + Django REST API + JWT認証 + Docker を使用しています。

### カスタマイズ

`backend/portfolio/management/commands/seed_portfolio.py` を編集して、
名前・メール・GitHub・自己紹介（日本語/英語）を更新してください。

### デプロイ

```bash
docker compose up --build
```

または Render の Blueprint（`render.yaml`）でワンクリックデプロイ。

### 求職先

- Wantedly（スタートアップ向け）
- Green（開発者向け）
- TokyoDev（英語可の求人）
- Findy（スキルマッチング）
