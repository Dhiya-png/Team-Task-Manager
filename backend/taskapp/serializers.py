from rest_framework import serializers
from django.contrib.auth.models import User
from .models import TaskModel

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskModel
        fields = ['id', 'title', 'desc', 'status', 'created_at', 'updated_at']

