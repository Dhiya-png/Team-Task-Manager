from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class TaskModel(models.Model):
    choice = [('pending','pending'),('in_progress','in_progress'),('completed','completed')]
    title = models.CharField(max_length=100)
    desc = models.TextField(blank = True,null= True)
    status =  models.CharField(max_length=100,choices=choice,default='pending')
    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title