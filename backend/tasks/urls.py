from django.urls import path

from .views import RegisterView, TaskDetailView, TaskListCreateView, TaskStatsView

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("tasks/", TaskListCreateView.as_view(), name="task-list"),
    path("tasks/stats/", TaskStatsView.as_view(), name="task-stats"),
    path("tasks/<int:pk>/", TaskDetailView.as_view(), name="task-detail"),
]
