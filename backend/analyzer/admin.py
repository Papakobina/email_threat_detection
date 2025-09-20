from django.contrib import admin
from .models import EmailAnalysis


@admin.register(EmailAnalysis)
class EmailAnalysisAdmin(admin.ModelAdmin):
    list_display = ('id', 'threat_score', 'threats_detected', 'sender_email', 'created_at')
    list_filter = ('threat_score', 'created_at')
    search_fields = ('sender_email', 'subject')
    ordering = ('-created_at',)
