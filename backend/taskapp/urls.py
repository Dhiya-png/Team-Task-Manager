from django .urls import path
from .views import*

urlpatterns = [
    path('login/', LoginView.as_view(), name='login'),
    path('tasks/', TaskListView.as_view(), name='task-list'),
    path('tasks/<int:pk>/', TaskDetailView.as_view(), name='task-detail'),
]