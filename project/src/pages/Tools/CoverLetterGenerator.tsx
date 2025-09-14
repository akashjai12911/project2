import React, { useState } from 'react';
import { FileText, Wand2, Download, Copy } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Input } from '../../components/UI/Input';

export function CoverLetterGenerator() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: '',
    hiringManager: '',
    jobDescription: '',
    experience: '',
    tone: 'professional'
  });
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const mockCoverLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the Software Engineer position at TechCorp. With my background in full-stack development and passion for creating innovative solutions, I am excited about the opportunity to contribute to your team's success.

In my previous role as a Junior Developer, I successfully developed and maintained web applications using React, Node.js, and MongoDB. I led a project that improved application performance by 40% and reduced loading times significantly. My experience with agile methodologies and collaborative development aligns perfectly with the requirements outlined in your job posting.

What particularly excites me about TechCorp is your commitment to cutting-edge technology and innovation. I am eager to bring my technical skills, problem-solving abilities, and enthusiasm for continuous learning to help drive your company's mission forward.

I would welcome the opportunity to discuss how my skills and experience can contribute to your team. Thank you for considering my application. I look forward to hearing from you soon.

Sincerely,
[Your Name]`;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedLetter(mockCoverLetter);
      setIsGenerating(false);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            AI Cover Letter Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create personalized cover letters that complement your resume
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Job Details
            </h2>
            <div className="space-y-4">
              <Input
                label="Job Title"
                placeholder="e.g., Software Engineer"
                value={formData.jobTitle}
                onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
              />
              
              <Input
                label="Company Name"
                placeholder="e.g., TechCorp"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              />
              
              <Input
                label="Hiring Manager (Optional)"
                placeholder="e.g., John Smith"
                value={formData.hiringManager}
                onChange={(e) => setFormData({ ...formData, hiringManager: e.target.value })}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Job Description
                </label>
                <textarea
                  className="w-full h-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
                  placeholder="Paste the job description here..."
                  value={formData.jobDescription}
                  onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Your Experience
                </label>
                <textarea
                  className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
                  placeholder="Briefly describe your relevant experience..."
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Tone
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={formData.tone}
                  onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                >
                  <option value="professional">Professional</option>
                  <option value="enthusiastic">Enthusiastic</option>
                  <option value="confident">Confident</option>
                  <option value="friendly">Friendly</option>
                </select>
              </div>

              <Button
                onClick={handleGenerate}
                loading={isGenerating}
                className="w-full"
                disabled={!formData.jobTitle || !formData.companyName}
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Generate Cover Letter'}
              </Button>
            </div>
          </Card>

          {/* Generated Letter */}
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Generated Cover Letter
              </h2>
              {generatedLetter && (
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              )}
            </div>

            {generatedLetter ? (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 min-h-96">
                <pre className="whitespace-pre-wrap text-gray-900 dark:text-white font-sans leading-relaxed">
                  {generatedLetter}
                </pre>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center min-h-96 flex items-center justify-center">
                <div>
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Fill out the job details to generate your personalized cover letter
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Cover Letter Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
                Personalize Each Letter
              </h3>
              <p className="text-sm text-blue-800 dark:text-blue-300">
                Tailor your cover letter to each specific job and company
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-medium text-green-900 dark:text-green-200 mb-2">
                Show Your Value
              </h3>
              <p className="text-sm text-green-800 dark:text-green-300">
                Highlight specific achievements and how you can benefit the company
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h3 className="font-medium text-purple-900 dark:text-purple-200 mb-2">
                Keep It Concise
              </h3>
              <p className="text-sm text-purple-800 dark:text-purple-300">
                Aim for 3-4 paragraphs and no more than one page
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}