from django.db import models


class EmailAnalysis(models.Model):
    email_content = models.TextField()
    sender_email = models.EmailField(blank=True, null=True)
    subject = models.CharField(max_length=500, blank=True, null=True)
    threat_score = models.IntegerField()  # 0-100
    threats_detected = models.JSONField(default=list)
    analysis_details = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return f"Analysis {self.id} - Score: {self.threat_score}"
