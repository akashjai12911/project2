import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, BarChart3, Target, Edit, Trash2, Download, Eye } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { useAuth } from '../../contexts/AuthContext';

interface Resume {
  id: string;
  title: string;
  template: string;
  lastModified: string;
  atsScore?: number;
  status: 'draft' | 'completed';
}

export function Dashboard() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);

  useEffect(() => {
    // Load resumes from localStorage
    const savedResumes = localStorage.getItem('resumate_resumes');
    if (savedResumes) {
      setResumes(JSON.parse(savedResumes));
    } else {
      // Create sample resumes for demo
      const sampleResumes: Resume[] = [
        {
          id: '1',
          title: 'Software Engineer Resume',
          template: 'Modern',
          lastModified: '2025-01-15',
          atsScore: 85,
          status: 'completed'
        },
        {
          id: '2',
          title: 'Marketing Manager Resume',
          template: 'Professional',
          lastModified: '2025-01-14',
          atsScore: 78,
          status: 'draft'
        }
      ];
      setResumes(sampleResumes);
      localStorage.setItem('resumate_resumes', JSON.stringify(sampleResumes));
    }
  }, []);

  const deleteResume = (id: string) => {
    const updatedResumes = resumes.filter(resume => resume.id !== id);
    setResumes(updatedResumes);
    localStorage.setItem('resumate_resumes', JSON.stringify(updatedResumes));
  };

  const stats = [
    {
      title: 'Total Resumes',
      value: resumes.length,
      icon: <FileText className="h-6 w-6" />,
      color: 'text-blue-600'
    },
    {
      title: 'Average ATS Score',
      value: resumes.length > 0 ? Math.round(resumes.reduce((acc, r) => acc + (r.atsScore || 0), 0) / resumes.length) : 0,
      icon: <BarChart3 className="h-6 w-6" />,
      color: 'text-green-600'
    },
    {
      title: 'Completed',
      value: resumes.filter(r => r.status === 'completed').length,
      icon: <Target className="h-6 w-6" />,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your resumes and track your job search progress
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 mb-4 ${stat.color}`}>
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{stat.title}</p>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/builder">
            <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4">
              <Plus className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">New Resume</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Start from scratch</p>
            </Card>
          </Link>
          <Link to="/analyzer">
            <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4">
              <BarChart3 className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">Analyze Resume</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get ATS score</p>
            </Card>
          </Link>
          <Link to="/matcher">
            <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">Job Matcher</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Match to jobs</p>
            </Card>
          </Link>
          <Link to="/cover-letter">
            <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4">
              <FileText className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 dark:text-white">Cover Letter</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Generate letter</p>
            </Card>
          </Link>
        </div>

        {/* Resumes List */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Your Resumes
            </h2>
            <Link to="/builder">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create New
              </Button>
            </Link>
          </div>

          {resumes.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No resumes yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Create your first resume to get started
              </p>
              <Link to="/builder">
                <Button>Create Resume</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {resume.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Template: {resume.template}</span>
                        <span>Modified: {resume.lastModified}</span>
                        {resume.atsScore && (
                          <span className={`font-medium ${
                            resume.atsScore >= 80 ? 'text-green-600' : 
                            resume.atsScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            ATS Score: {resume.atsScore}%
                          </span>
                        )}
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          resume.status === 'completed' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        }`}>
                          {resume.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link to={`/builder/${resume.id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link to={`/analyzer/${resume.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => deleteResume(resume.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}