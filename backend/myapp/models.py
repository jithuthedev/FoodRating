from django.db import models
from django.utils import timezone

class Review_rating(models.Model):
    review = models.TextField()
    rating = models.TextField()
    date = models.DateTimeField(default=timezone.now)
    
    class Meta:
        ordering = ['-date']  # Order by newest first
    
