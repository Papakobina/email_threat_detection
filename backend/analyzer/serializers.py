from rest_framework import serializers
from .models import EmailAnalysis


class EmailAnalysisSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailAnalysis
        fields = '__all__'
        read_only_fields = ('id', 'created_at')


class EmailAnalyzeSerializer(serializers.Serializer):
    email_content = serializers.CharField()
    sender_email = serializers.EmailField(required=False, allow_blank=True)
    subject = serializers.CharField(required=False, allow_blank=True)
