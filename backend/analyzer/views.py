from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Count, Avg
from .models import EmailAnalysis
from .serializers import EmailAnalysisSerializer, EmailAnalyzeSerializer
from .threat_analyzer import ThreatAnalyzer


class EmailAnalysisListView(generics.ListAPIView):
    """Get analysis history"""
    queryset = EmailAnalysis.objects.all()[:50]  # Limit to last 50
    serializer_class = EmailAnalysisSerializer


@api_view(['POST'])
def analyze_email(request):
    """Analyze email content for threats"""
    serializer = EmailAnalyzeSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        # Extract data
        email_content = serializer.validated_data['email_content']
        sender_email = serializer.validated_data.get('sender_email', '')
        subject = serializer.validated_data.get('subject', '')
        
        # Analyze with AI
        analyzer = ThreatAnalyzer()
        analysis_result = analyzer.analyze_email(email_content, sender_email, subject)
        
        # Save to database
        email_analysis = EmailAnalysis.objects.create(
            email_content=email_content,
            sender_email=sender_email,
            subject=subject,
            threat_score=analysis_result['threat_score'],
            threats_detected=analysis_result['threats_detected'],
            analysis_details=analysis_result
        )
        
        # Return analysis result
        response_data = {
            'id': email_analysis.id,
            'threat_score': analysis_result['threat_score'],
            'threat_level': analysis_result['threat_level'],
            'threats_detected': analysis_result['threats_detected'],
            'explanations': analysis_result.get('explanations', {}),
            'confidence': analysis_result.get('confidence', 80),
            'recommendations': analysis_result.get('recommendations', []),
            'created_at': email_analysis.created_at
        }
        
        return Response(response_data, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response(
            {'error': f'Analysis failed: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def get_stats(request):
    """Get threat statistics"""
    try:
        total_analyses = EmailAnalysis.objects.count()
        
        if total_analyses == 0:
            return Response({
                'total_analyses': 0,
                'average_threat_score': 0,
                'threat_distribution': {'LOW': 0, 'MEDIUM': 0, 'HIGH': 0},
                'common_threats': []
            })
        
        # Calculate average threat score
        avg_score = EmailAnalysis.objects.aggregate(Avg('threat_score'))['threat_score__avg']
        
        # Threat level distribution
        threat_distribution = {'LOW': 0, 'MEDIUM': 0, 'HIGH': 0}
        
        analyses = EmailAnalysis.objects.all()
        for analysis in analyses:
            score = analysis.threat_score
            if score >= 70:
                threat_distribution['HIGH'] += 1
            elif score >= 40:
                threat_distribution['MEDIUM'] += 1
            else:
                threat_distribution['LOW'] += 1
        
        # Most common threats
        all_threats = []
        for analysis in analyses:
            all_threats.extend(analysis.threats_detected)
        
        threat_counts = {}
        for threat in all_threats:
            threat_counts[threat] = threat_counts.get(threat, 0) + 1
        
        common_threats = sorted(threat_counts.items(), key=lambda x: x[1], reverse=True)[:5]
        
        return Response({
            'total_analyses': total_analyses,
            'average_threat_score': round(avg_score or 0, 2),
            'threat_distribution': threat_distribution,
            'common_threats': [{'threat': threat, 'count': count} for threat, count in common_threats]
        })
        
    except Exception as e:
        return Response(
            {'error': f'Failed to get stats: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
