from rest_framework import serializers

from .models import ContactMessage, Profile, Project, Skill


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = [
            "name_en",
            "name_ja",
            "title_en",
            "title_ja",
            "bio_en",
            "bio_ja",
            "location",
            "email",
            "github_url",
            "linkedin_url",
            "resume_url",
            "available_for_hire",
        ]


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name", "category", "order"]


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "id",
            "title_en",
            "title_ja",
            "description_en",
            "description_ja",
            "tech_stack",
            "github_url",
            "live_url",
            "featured",
            "order",
        ]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "message", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Message must be at least 10 characters.")
        return value
