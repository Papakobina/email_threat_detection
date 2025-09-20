from django.urls import path
from . import views

urlpatterns = [
    path('analyze/', views.analyze_email, name='analyze_email'),
    path('history/', views.EmailAnalysisListView.as_view(), name='analysis_history'),
    path('stats/', views.get_stats, name='stats'),
]
