from django.core.management.base import BaseCommand

from portfolio.models import Profile, Project, Skill


class Command(BaseCommand):
    help = "Load sample portfolio data for demo purposes"

    def handle(self, *args, **options):
        Profile.objects.all().delete()
        Skill.objects.all().delete()
        Project.objects.all().delete()

        Profile.objects.create(
            name_en="Your Name",
            name_ja="あなたの名前",
            title_en="Junior Full-Stack Developer | React · Django · APIs",
            title_ja="ジュニアフルスタックエンジニア | React · Django · API",
            bio_en=(
                "I build clean, production-ready web applications with React, TypeScript, "
                "Django REST Framework, and Docker. Currently seeking junior developer roles "
                "at Tokyo startups where I can ship features, learn fast, and grow with the team."
            ),
            bio_ja=(
                "React、TypeScript、Django REST Framework、Dockerを使った"
                "本番環境向けのWebアプリケーションを開発しています。"
                "東京のスタートアップでジュニア開発者として、"
                "機能開発に貢献しながら成長したいと考えています。"
            ),
            location="Tokyo, Japan",
            email="hello@example.com",
            github_url="https://github.com/yourusername",
            linkedin_url="https://linkedin.com/in/yourusername",
            available_for_hire=True,
        )

        skills = [
            ("React", "frontend", 1),
            ("TypeScript", "frontend", 2),
            ("Tailwind CSS", "frontend", 3),
            ("Python", "backend", 1),
            ("Django", "backend", 2),
            ("Django REST Framework", "backend", 3),
            ("PostgreSQL", "backend", 4),
            ("REST API Design", "backend", 5),
            ("Docker", "devops", 1),
            ("Render", "devops", 2),
            ("Git / GitHub", "devops", 3),
            ("English", "other", 1),
            ("Japanese (N3+)", "other", 2),
        ]
        Skill.objects.bulk_create(
            [Skill(name=n, category=c, order=o) for n, c, o in skills]
        )

        Project.objects.create(
            title_en="TaskFlow API — Live Demo",
            title_ja="TaskFlow API — ライブデモ",
            description_en=(
                "Full-stack task board with JWT authentication, REST CRUD endpoints, "
                "and a React dashboard. Demonstrates API design, auth flows, and "
                "deployment with Docker on Render."
            ),
            description_ja=(
                "JWT認証、REST CRUDエンドポイント、Reactダッシュボードを備えた"
                "フルスタックタスクボード。API設計、認証フロー、"
                "Docker + Renderでのデプロイを実演します。"
            ),
            tech_stack=["React", "TypeScript", "Django REST", "JWT", "Docker", "Render"],
            github_url="https://github.com/yourusername/portfolio-tokyo",
            live_url="/demo",
            featured=True,
            order=1,
        )

        Project.objects.create(
            title_en="Portfolio API",
            title_ja="ポートフォリオ API",
            description_en=(
                "This site is powered by a Django REST API with bilingual content, "
                "contact form persistence, and health-check endpoints for production monitoring."
            ),
            description_ja=(
                "このサイトはDjango REST APIで動作しています。"
                "バイリンガルコンテンツ、お問い合わせフォーム、"
                "本番監視用ヘルスチェックエンドポイントを備えています。"
            ),
            tech_stack=["Django", "DRF", "PostgreSQL", "CORS", "WhiteNoise"],
            featured=False,
            order=2,
        )

        self.stdout.write(self.style.SUCCESS("Sample portfolio data loaded."))
