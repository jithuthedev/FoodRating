from django.contrib import admin
from .models import Review_rating

# Register your models here.
@admin.register(Review_rating)
class ReviewRatingAdmin(admin.ModelAdmin):
    list_display = ('id', 'review', 'rating', 'date')
    list_filter = ('rating', 'date')
    search_fields = ('review',)
    readonly_fields = ('date',)
    ordering = ('-date',)
