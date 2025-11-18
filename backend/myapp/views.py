from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
import logging
from .models import Review_rating
from math import ceil
from django.db.models import Count
from .model_utils import predict_rating

# @api_view(['GET'])
# def hello_wold(request):
#     return Response({
#         "massage":"hello"
#     })

@api_view(['POST'])
def get_rate(request):
    user_data = request.data
    review = user_data['review']
    
    rating = predict_rating(review)
    
    data = Review_rating.objects.create(review=review, rating=str(rating))
    return Response({
        'id': data.id,
        'review': data.review,
        'rating': int(data.rating),  
        'date': data.date.isoformat()
    })

@api_view(['GET'])
def get_reviews(request):
    page = int(request.GET.get('page', 1))
    limit = int(request.GET.get('limit', 20))
    offset = (page - 1) * limit
    total_reviews = Review_rating.objects.count()
    total_pages = ceil(total_reviews / limit) if total_reviews > 0 else 1
    reviews_queryset = Review_rating.objects.all()[offset:offset + limit]
    reviews = []
    for review in reviews_queryset:
        rating_value = round(float(review.rating))
        rating_value = max(1, min(5, rating_value))
        reviews.append({
            'id': review.id,
            'review': review.review,
            'rating': int(rating_value),
            'date': review.date.isoformat()
        })
    
    return Response({
        'reviews': reviews,
        'currentPage': page,
        'totalPages': total_pages
    })

@api_view(['GET'])
def get_review_summary(request):
    total_reviews = Review_rating.objects.count()
    if total_reviews == 0:
        return Response({})
    
    all_reviews = Review_rating.objects.all()
    summary = {}
    for review in all_reviews:
        rating = round(float(review.rating))
        rating = max(1, min(5, int(rating)))
        summary[rating] = summary.get(rating, 0) + 1

    for star in range(1, 6):
        if star not in summary:
            summary[star] = 0
    
    return Response(summary)