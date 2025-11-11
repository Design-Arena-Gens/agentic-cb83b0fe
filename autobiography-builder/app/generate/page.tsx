'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

type WritingStyle = 'emotional' | 'professional' | 'simple' | 'poetic';

export default function GeneratePage() {
  const router = useRouter();
  const [selectedStyle, setSelectedStyle] = useState<WritingStyle>('emotional');
  const [generatedStory, setGeneratedStory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [title, setTitle] = useState('My Life Story');
  const [editedStory, setEditedStory] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/auth/signin');
    }
  }, [router]);

  const generateStory = async () => {
    setIsGenerating(true);

    const personalInfo = JSON.parse(localStorage.getItem('personalInfo') || '{}');
    const childhood = JSON.parse(localStorage.getItem('childhood') || '{}');
    const education = JSON.parse(localStorage.getItem('education') || '{}');
    const career = JSON.parse(localStorage.getItem('career') || '{}');
    const family = JSON.parse(localStorage.getItem('family') || '{}');
    const challenges = JSON.parse(localStorage.getItem('challenges') || '{}');
    const dreams = JSON.parse(localStorage.getItem('dreams') || '{}');

    const data = {
      userId: '1',
      personalInfo,
      childhood,
      education,
      career,
      family,
      challenges,
      dreams,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data, style: selectedStyle }),
      });

      const result = await response.json();
      setGeneratedStory(result.story);
      setEditedStory(result.story);
    } catch (error) {
      console.error('Error generating story:', error);
      // Fallback demo content
      setGeneratedStory(generateDemoStory(data, selectedStyle));
      setEditedStory(generateDemoStory(data, selectedStyle));
    }

    setIsGenerating(false);
  };

  const generateDemoStory = (data: any, style: WritingStyle) => {
    const styleIntros = {
      emotional: "Every life is a story waiting to be told, and this is mine—a journey filled with love, loss, and the beautiful moments in between.",
      professional: "This autobiography chronicles my personal and professional development, highlighting key milestones and achievements throughout my life.",
      simple: "This is the story of my life. I want to share it with you in a clear and honest way.",
      poetic: "Like pages turning in the book of time, my life has unfolded in chapters of wonder, each moment a verse in the poetry of existence."
    };

    return `# ${data.personalInfo.fullName || 'My'} Life Story

${styleIntros[style]}

## Early Years

${data.childhood.earlyMemories || 'My earliest memories are filled with moments that shaped who I would become.'}

Born in ${data.personalInfo.birthPlace || 'a place I call home'} on ${data.personalInfo.dateOfBirth || 'a day that changed everything'}, I entered a world that would challenge and inspire me. ${data.personalInfo.background || 'My background provided the foundation for my journey.'}

${data.childhood.favoriteActivities || 'As a child, I found joy in simple pleasures.'} The people who surrounded me—${data.childhood.importantPeople || 'family, friends, and mentors'}—helped shape my understanding of the world.

## Education and Growth

${data.education.schools || 'My educational journey took me through various institutions'}, where I discovered my passion for ${data.education.favoriteSubjects || 'learning and exploration'}. ${data.education.achievements || 'Along the way, I achieved milestones that filled me with pride.'}

The mentors who guided me—${data.education.mentors || 'teachers and advisors'}—left an indelible mark on my character and ambitions.

## Career and Achievements

My professional path led me through ${data.career.jobs || 'various roles and experiences'}. ${data.career.achievements || 'I achieved successes that validated my hard work.'} Through developing ${data.career.skills || 'valuable skills and expertise'}, I found my place in the world.

${data.career.proudestMoments || 'The moments I cherish most are those where I made a difference.'}

## Family and Relationships

${data.family.relationships || 'The relationships in my life have been my greatest treasure.'} ${data.family.importantPeople || 'The people who matter most have stood by me through thick and thin.'}

${data.family.values || 'The values I learned about love, loyalty, and connection guide me still.'}

## Challenges and Lessons

Life has not always been easy. ${data.challenges.difficulties || 'I faced obstacles that tested my resolve.'} But through these trials, ${data.challenges.lessons || 'I learned invaluable lessons about resilience and courage.'}

${data.challenges.growth || 'These experiences transformed me, making me stronger and wiser.'}

## Dreams and Future

Looking forward, I am guided by ${data.dreams.beliefs || 'beliefs that give my life meaning'} and ${data.dreams.values || 'values that define my character'}.

${data.dreams.futureGoals || 'My dreams for the future continue to inspire me.'} When all is said and done, ${data.dreams.legacy || 'I hope to leave a legacy of love and positive impact.'}

---

*The End*`;
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;

    doc.setFontSize(22);
    doc.text(title, pageWidth / 2, 30, { align: 'center' });

    doc.setFontSize(12);
    const lines = doc.splitTextToSize(editedStory, maxWidth);
    doc.text(lines, margin, 50);

    doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
  };

  const exportToDOCX = async () => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: title,
            heading: HeadingLevel.HEADING_1,
            alignment: 'center',
          }),
          new Paragraph({ text: '' }),
          ...editedStory.split('\n\n').map(para =>
            new Paragraph({
              children: [new TextRun(para)],
            })
          ),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${title.replace(/\s+/g, '_')}.docx`);
  };

  const shareLink = () => {
    const shareableContent = encodeURIComponent(editedStory);
    const shareUrl = `${window.location.origin}/view?story=${shareableContent.substring(0, 1000)}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Shareable link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="text-purple-600 hover:text-purple-700 flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {!generatedStory ? (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
                Generate Your Autobiography
              </h1>
              <p className="text-gray-600 text-center mb-8">
                Choose a writing style to transform your story into a beautiful narrative
              </p>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="My Life Story"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <button
                  onClick={() => setSelectedStyle('emotional')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedStyle === 'emotional'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Emotional</h3>
                  <p className="text-sm text-gray-600">
                    Heartfelt and deeply personal, focusing on feelings and connections
                  </p>
                </button>

                <button
                  onClick={() => setSelectedStyle('professional')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedStyle === 'professional'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Professional</h3>
                  <p className="text-sm text-gray-600">
                    Polished and formal, emphasizing achievements and milestones
                  </p>
                </button>

                <button
                  onClick={() => setSelectedStyle('simple')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedStyle === 'simple'
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Simple</h3>
                  <p className="text-sm text-gray-600">
                    Clear and straightforward, easy for everyone to understand
                  </p>
                </button>

                <button
                  onClick={() => setSelectedStyle('poetic')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedStyle === 'poetic'
                      ? 'border-pink-600 bg-pink-50'
                      : 'border-gray-200 hover:border-pink-300'
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2">Poetic</h3>
                  <p className="text-sm text-gray-600">
                    Literary and artistic, using beautiful imagery and metaphors
                  </p>
                </button>
              </div>

              <button
                onClick={generateStory}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? 'Generating Your Story...' : 'Generate Autobiography'}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
                    <p className="text-gray-600">Style: {selectedStyle}</p>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-all"
                  >
                    {isEditing ? 'Preview' : 'Edit'}
                  </button>
                </div>

                {isEditing ? (
                  <textarea
                    value={editedStory}
                    onChange={(e) => setEditedStory(e.target.value)}
                    className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                  />
                ) : (
                  <div className="prose max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                      {editedStory}
                    </pre>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Export Your Autobiography</h2>

                <div className="grid md:grid-cols-3 gap-4">
                  <button
                    onClick={exportToPDF}
                    className="flex items-center justify-center space-x-2 px-6 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Export PDF</span>
                  </button>

                  <button
                    onClick={exportToDOCX}
                    className="flex items-center justify-center space-x-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Export DOCX</span>
                  </button>

                  <button
                    onClick={shareLink}
                    className="flex items-center justify-center space-x-2 px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span>Share Link</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    setGeneratedStory('');
                    setEditedStory('');
                  }}
                  className="w-full mt-4 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Generate New Version
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
