import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Save, Download, Eye, Wand2 } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Input } from '../../components/UI/Input';

export function ResumeBuilder() {
  const { id } = useParams();
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: []
  });

  const templates = [
    { id: 'modern', name: 'Modern', preview: 'Clean and contemporary design' },
    { id: 'professional', name: 'Professional', preview: 'Traditional corporate style' },
    { id: 'minimal', name: 'Minimal', preview: 'Simple and elegant layout' },
    { id: 'creative', name: 'Creative', preview: 'Bold and eye-catching design' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {id ? 'Edit Resume' : 'Create New Resume'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Build your professional resume with AI-powered suggestions
            </p>
          </div>
          <div className="flex space-x-4">
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Template Selection */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Choose Template
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      selectedTemplate === template.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="h-20 bg-gray-100 dark:bg-gray-700 rounded mb-2"></div>
                    <h3 className="font-medium text-gray-900 dark:text-white text-sm">
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {template.preview}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Personal Information */}
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Personal Information
                </h2>
                <Button variant="outline" size="sm">
                  <Wand2 className="h-4 w-4 mr-2" />
                  AI Suggestions
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={resumeData.personalInfo.fullName}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, fullName: e.target.value }
                  })}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, email: e.target.value }
                  })}
                />
                <Input
                  label="Phone"
                  placeholder="+1 (555) 123-4567"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, phone: e.target.value }
                  })}
                />
                <Input
                  label="Location"
                  placeholder="New York, NY"
                  value={resumeData.personalInfo.location}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, location: e.target.value }
                  })}
                />
                <Input
                  label="LinkedIn"
                  placeholder="linkedin.com/in/johndoe"
                  value={resumeData.personalInfo.linkedin}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, linkedin: e.target.value }
                  })}
                />
                <Input
                  label="Website"
                  placeholder="johndoe.com"
                  value={resumeData.personalInfo.website}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, website: e.target.value }
                  })}
                />
              </div>
            </Card>

            {/* Professional Summary */}
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Professional Summary
                </h2>
                <Button variant="outline" size="sm">
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate with AI
                </Button>
              </div>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 h-32 resize-none"
                placeholder="Write a compelling professional summary that highlights your key achievements and career goals..."
                value={resumeData.summary}
                onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
              />
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                2-3 sentences that showcase your expertise and value proposition
              </p>
            </Card>

            {/* Placeholder sections for Experience, Education, Skills, Projects */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Work Experience
              </h2>
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>Experience section coming soon...</p>
                <Button className="mt-4">Add Experience</Button>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Education
              </h2>
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>Education section coming soon...</p>
                <Button className="mt-4">Add Education</Button>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Skills
              </h2>
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>Skills section coming soon...</p>
                <Button className="mt-4">Add Skills</Button>
              </div>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Live Preview
              </h3>
              <div className="bg-white border border-gray-200 rounded-lg p-6 min-h-96">
                <div className="text-center text-gray-500">
                  <p>Resume preview will appear here</p>
                  <p className="text-sm mt-2">Start filling out your information to see the preview</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}