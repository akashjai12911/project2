import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Upload, FileText, BarChart3, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';

export function ResumeAnalyzer() {
  const { id } = useParams();
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockAnalysis = {
    overallScore: 78,
    atsCompatibility: 85,
    keywordMatch: 72,
    sections: {
      contact: { score: 95, status: 'excellent' },
      summary: { score: 80, status: 'good' },
      experience: { score: 75, status: 'good' },
      education: { score: 90, status: 'excellent' },
      skills: { score: 65, status: 'needs_improvement' }
    },
    suggestions: [
      {
        type: 'improvement',
        category: 'Keywords',
        message: 'Add more industry-specific keywords like "React", "Node.js", and "AWS"',
        priority: 'high'
      },
      {
        type: 'improvement',
        category: 'Experience',
        message: 'Quantify your achievements with specific numbers and metrics',
        priority: 'high'
      },
      {
        type: 'improvement',
        category: 'Skills',
        message: 'Include more technical skills relevant to your target role',
        priority: 'medium'
      },
      {
        type: 'grammar',
        category: 'Grammar',
        message: 'Fix 3 grammar issues found in the experience section',
        priority: 'medium'
      }
    ],
    missingKeywords: ['React', 'Node.js', 'AWS', 'Docker', 'TypeScript'],
    strengths: [
      'Clear and professional formatting',
      'Strong educational background',
      'Good use of action verbs',
      'Appropriate length (1-2 pages)'
    ]
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setAnalysisResult(mockAnalysis);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'good':
        return <CheckCircle className="h-5 w-5 text-yellow-600" />;
      case 'needs_improvement':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <XCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Resume Analyzer
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Get detailed feedback and ATS compatibility scores for your resume
          </p>
        </div>

        {!analysisResult ? (
          /* Upload Section */
          <Card className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Upload className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Upload Your Resume
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Upload your resume in PDF or Word format to get instant analysis and feedback
              </p>
              <div className="space-y-4">
                <Button onClick={handleAnalyze} loading={isAnalyzing} className="w-full">
                  {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Sample Resume'}
                </Button>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Supported formats: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>
            </div>
          </Card>
        ) : (
          /* Analysis Results */
          <div className="space-y-8">
            {/* Overall Score */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getScoreColor(analysisResult.overallScore)} mb-2`}>
                    {analysisResult.overallScore}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Overall Score
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.overallScore}%` }}
                  ></div>
                </div>
              </Card>

              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getScoreColor(analysisResult.atsCompatibility)} mb-2`}>
                    {analysisResult.atsCompatibility}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    ATS Compatible
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.atsCompatibility}%` }}
                  ></div>
                </div>
              </Card>

              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getScoreColor(analysisResult.keywordMatch)} mb-2`}>
                    {analysisResult.keywordMatch}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Keyword Match
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${analysisResult.keywordMatch}%` }}
                  ></div>
                </div>
              </Card>
            </div>

            {/* Section Breakdown */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Section Analysis
              </h2>
              <div className="space-y-4">
                {Object.entries(analysisResult.sections).map(([section, data]) => (
                  <div key={section} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(data.status)}
                      <span className="font-medium text-gray-900 dark:text-white capitalize">
                        {section.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`font-semibold ${getScoreColor(data.score)}`}>
                        {data.score}%
                      </span>
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${data.score}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Suggestions */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Improvement Suggestions
              </h2>
              <div className="space-y-4">
                {analysisResult.suggestions.map((suggestion, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {suggestion.category}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(suggestion.priority)}`}>
                        {suggestion.priority} priority
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {suggestion.message}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Missing Keywords */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Missing Keywords
              </h2>
              <div className="flex flex-wrap gap-2">
                {analysisResult.missingKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </Card>

            {/* Strengths */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Resume Strengths
              </h2>
              <div className="space-y-2">
                {analysisResult.strengths.map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{strength}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Download Report
              </Button>
              <Button>
                <BarChart3 className="h-4 w-4 mr-2" />
                Improve Resume
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}