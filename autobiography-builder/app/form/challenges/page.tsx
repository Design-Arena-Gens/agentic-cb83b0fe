'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ChallengesForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    difficulties: '',
    lessons: '',
    growth: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('challenges');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('challenges', JSON.stringify(formData));
    router.push('/form/dreams');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Link href="/dashboard" className="text-purple-600 hover:text-purple-700 flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Dashboard</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Life Challenges & Lessons</h1>
              <p className="text-gray-600">Share the obstacles you've overcome and what you learned</p>
              <div className="mt-4 bg-red-50 rounded-lg p-3">
                <div className="flex items-center space-x-2 text-sm text-red-800">
                  <span className="font-semibold">Step 6 of 7</span>
                  <span>•</span>
                  <span>Challenges & Lessons</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulties Faced *
                </label>
                <textarea
                  value={formData.difficulties}
                  onChange={(e) => setFormData({ ...formData, difficulties: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  rows={4}
                  placeholder="What major challenges or hardships have you faced?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lessons Learned *
                </label>
                <textarea
                  value={formData.lessons}
                  onChange={(e) => setFormData({ ...formData, lessons: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  rows={4}
                  placeholder="What important lessons did these experiences teach you?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Personal Growth *
                </label>
                <textarea
                  value={formData.growth}
                  onChange={(e) => setFormData({ ...formData, growth: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  rows={4}
                  placeholder="How have these challenges shaped who you are today?"
                  required
                />
              </div>

              <div className="flex justify-between pt-6">
                <button
                  type="button"
                  onClick={() => router.push('/form/family')}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                >
                  Next: Dreams & Goals
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
