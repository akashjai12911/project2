import React, { useState } from 'react';
import { Target, Upload, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';

export function JobMatcher() {
  const [jobDescription, setJobDescription] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [isMatching, setIsMatching] = useState(false);

  const mockMatchResult = {
    overallMatch: 72,
    skillsMatch: 68,
    experienceMatch: 78,
    educationMatch: 85,
    matchedSkills: ['JavaScript', 'React', 'CSS', 'HTML', 'Git'],
    missingSkills: ['Node.js', 'TypeScript', 'AWS', 'Docker', 'MongoDB'],
    recommendations: [
      {
        type: 'skill',
        title: 'Learn Node.js',
        description: 'This backend technology is mentioned 3 times in the job description',
        priority: 'high',
        timeToLearn: '2-3 months'
      },
      {
        type: 'certification',
        title: 'AWS Cloud Practitioner',
        description: 'Cloud experience is highly valued for this role',
        priority: 'medium',
        timeToLearn: '1-2 months'
      },
      {
        type: 'project',
        title: 'Build a Full-Stack Application',
        description: 'Showcase your ability to work with both frontend and backend',
        priority: 'high',
        timeToLearn: '1 month'
      }
    ],
    keywordDensity: {
      'React': 8,
      'JavaScript': 6,
      'Node.js': 5,
      'AWS': 4,
      'TypeScript': 3
    }
  };

  const handleMatch = () => {
    if (!jobDescription.trim()) return;
    
    setIsMatching(true);
    setTimeout(() => {
      setMatchResult(mockMatchResult);
      setIsMatching(false);
    }, 2000);
  };

  const getMatchColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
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
            Job Description Matcher
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Compare your resume against job descriptions and get personalized recommendations
          </p>
        </div>

        {!matchResult ? (
          /* Input Section */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Upload Your Resume
              </h2>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your resume or click to browse
                </p>
                <Button variant="outline">Choose File</Button>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  PDF, DOC, DOCX up to 5MB
                </p>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Job Description
              </h2>
              <textarea
                className="w-full h-64 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
              <div className="mt-4 flex justify-between items-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {jobDescription.length} characters
                </p>
                <Button 
                  onClick={handleMatch} 
                  loading={isMatching}
                  disabled={!jobDescription.trim()}
                >
                  <Target className="h-4 w-4 mr-2" />
                  {isMatching ? 'Analyzing...' : 'Match Resume'}
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-8">
            {/* Match Scores */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getMatchColor(matchResult.overallMatch)} mb-2`}>
                    {matchResult.overallMatch}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Overall Match
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${matchResult.overallMatch}%` }}
                  ></div>
                </div>
              </Card>

              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getMatchColor(matchResult.skillsMatch)} mb-2`}>
                    {matchResult.skillsMatch}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Skills Match
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${matchResult.skillsMatch}%` }}
                  ></div>
                </div>
              </Card>

              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getMatchColor(matchResult.experienceMatch)} mb-2`}>
                    {matchResult.experienceMatch}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Experience Match
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${matchResult.experienceMatch}%` }}
                  ></div>
                </div>
              </Card>

              <Card className="text-center">
                <div className="mb-4">
                  <div className={`text-4xl font-bold ${getMatchColor(matchResult.educationMatch)} mb-2`}>
                    {matchResult.educationMatch}%
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Education Match
                  </h3>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-orange-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${matchResult.educationMatch}%` }}
                  ></div>
                </div>
              </Card>
            </div>

            {/* Skills Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Matched Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {matchResult.matchedSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>

              <Card>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Missing Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {matchResult.missingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </div>

            {/* Recommendations */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Personalized Recommendations
              </h2>
              <div className="space-y-4">
                {matchResult.recommendations.map((rec, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {rec.type === 'skill' && <TrendingUp className="h-5 w-5 text-blue-600" />}
                        {rec.type === 'certification' && <BarChart3 className="h-5 w-5 text-green-600" />}
                        {rec.type === 'project' && <Target className="h-5 w-5 text-purple-600" />}
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {rec.title}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                          {rec.priority} priority
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {rec.timeToLearn}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {rec.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Keyword Density */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Keyword Frequency in Job Description
              </h2>
              <div className="space-y-3">
                {Object.entries(matchResult.keywordDensity).map(([keyword, count]) => (
                  <div key={keyword} className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 dark:text-white">{keyword}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(count / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                        {count}x
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <Button variant="outline" onClick={() => setMatchResult(null)}>
                Try Another Job
              </Button>
              <Button>
                Improve Resume
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}