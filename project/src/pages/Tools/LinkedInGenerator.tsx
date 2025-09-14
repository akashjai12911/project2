import React, { useState } from 'react';
import { Linkedin, Wand2, Copy, User } from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Input } from '../../components/UI/Input';

export function LinkedInGenerator() {
  const [formData, setFormData] = useState({
    profession: '',
    industry: '',
    experience: '',
    skills: '',
    achievements: '',
    tone: 'professional'
  });
  const [generatedBio, setGeneratedBio] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const mockBio = `🚀 Full-Stack Developer | React & Node.js Specialist | Building Scalable Web Solutions

Passionate software engineer with 3+ years of experience creating innovative web applications that drive business growth. I specialize in modern JavaScript frameworks and have a proven track record of delivering high-quality, user-centric solutions.

💼 Currently: Senior Developer at TechCorp, leading frontend development initiatives
🎯 Expertise: React, Node.js, TypeScript, AWS, MongoDB
📈 Impact: Improved application performance by 40% and reduced loading times across multiple projects

I'm passionate about clean code, agile methodologies, and continuous learning. Always excited to connect with fellow developers and explore new opportunities in the tech space.

Let's connect and build something amazing together! 🤝

#SoftwareDevelopment #React #NodeJS #WebDevelopment #TechInnovation`;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedBio(mockBio);
      setIsGenerating(false);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedBio);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            LinkedIn Bio Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create a compelling LinkedIn summary that showcases your professional brand
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Professional Details
            </h2>
            <div className="space-y-4">
              <Input
                label="Current Profession/Title"
                placeholder="e.g., Software Engineer, Marketing Manager"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
              />
              
              <Input
                label="Industry"
                placeholder="e.g., Technology, Healthcare, Finance"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Years of Experience
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                >
                  <option value="">Select experience level</option>
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="mid">Mid Level (3-5 years)</option>
                  <option value="senior">Senior Level (6-10 years)</option>
                  <option value="executive">Executive Level (10+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Key Skills
                </label>
                <textarea
                  className="w-full h-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
                  placeholder="List your top skills separated by commas..."
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Key Achievements
                </label>
                <textarea
                  className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
                  placeholder="Describe your notable achievements and accomplishments..."
                  value={formData.achievements}
                  onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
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
                  <option value="creative">Creative</option>
                  <option value="authoritative">Authoritative</option>
                </select>
              </div>

              <Button
                onClick={handleGenerate}
                loading={isGenerating}
                className="w-full"
                disabled={!formData.profession || !formData.industry}
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Generate LinkedIn Bio'}
              </Button>
            </div>
          </Card>

          {/* Generated Bio */}
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Generated LinkedIn Bio
              </h2>
              {generatedBio && (
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Bio
                </Button>
              )}
            </div>

            {generatedBio ? (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 min-h-96">
                <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Your Name</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">LinkedIn Profile Preview</p>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap text-gray-900 dark:text-white font-sans leading-relaxed">
                  {generatedBio}
                </pre>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center min-h-96 flex items-center justify-center">
                <div>
                  <Linkedin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Fill out your professional details to generate your LinkedIn bio
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* LinkedIn Tips */}
        <Card className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            LinkedIn Bio Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
                Hook in First Line
              </h3>
              <p className="text-sm text-blue-800 dark:text-blue-300">
                Start with your most compelling professional statement
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-medium text-green-900 dark:text-green-200 mb-2">
                Use Keywords
              </h3>
              <p className="text-sm text-green-800 dark:text-green-300">
                Include industry-relevant keywords for better discoverability
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h3 className="font-medium text-purple-900 dark:text-purple-200 mb-2">
                Show Personality
              </h3>
              <p className="text-sm text-purple-800 dark:text-purple-300">
                Let your unique voice and passion shine through
              </p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <h3 className="font-medium text-orange-900 dark:text-orange-200 mb-2">
                Call to Action
              </h3>
              <p className="text-sm text-orange-800 dark:text-orange-300">
                End with an invitation to connect or collaborate
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}