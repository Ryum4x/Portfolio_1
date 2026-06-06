from django.db import models


class Profile(models.Model):
    name_en = models.CharField(max_length=120)
    name_ja = models.CharField(max_length=120)
    title_en = models.CharField(max_length=200)
    title_ja = models.CharField(max_length=200)
    bio_en = models.TextField()
    bio_ja = models.TextField()
    location = models.CharField(max_length=120, default="Tokyo, Japan")
    email = models.EmailField()
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    resume_url = models.URLField(blank=True)
    available_for_hire = models.BooleanField(default=True)

    class Meta:
        verbose_name_plural = "profile"

    def __str__(self):
        return self.name_en


class Skill(models.Model):
    CATEGORY_CHOICES = [
        ("frontend", "Frontend"),
        ("backend", "Backend"),
        ("devops", "DevOps"),
        ("other", "Other"),
    ]

    name = models.CharField(max_length=80)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["category", "order"]

    def __str__(self):
        return self.name


class Project(models.Model):
    title_en = models.CharField(max_length=200)
    title_ja = models.CharField(max_length=200)
    description_en = models.TextField()
    description_ja = models.TextField()
    tech_stack = models.JSONField(default=list)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.title_en


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    read = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.email})"
