from django.urls import path
from .views import *

urlpatterns = [
    # path("",views.home,name= "home"),
    
    # path('hello/',hello_wold),
    path('getrate/',get_rate),
    path('getreviews/',get_reviews),
    path('reviews/summary/',get_review_summary),

]