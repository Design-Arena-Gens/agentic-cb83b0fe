'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DreamsForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    beliefs: '',
    values: '',
    futureGoals: '',
    legacy: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('dreams');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('dreams', JSON.stringify(formData));
    router.push('/generate');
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
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Dreams, Beliefs & Future Goals</h1>
              <p className="text-gray-600">Share your vision and aspirations</p>
              <div className="mt-4 bg-indigo-50 rounded-lg p-3">
                <div className="flex items-center space-x-2 text-sm text-indigo-800">
                  <span className="font-semibold">Step 7 of 7</span>
                  <span>•</span>
                  <span>Dreams & Future</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Core Beliefs *
                </label>
                <textarea
                  value={formData.beliefs}
                  onChange={(e) => setFormData({ ...formData, beliefs: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  placeholder="What are your fundamental beliefs about life, people, and the world?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Personal Values *
                </label>
                <textarea
                  value={formData.values}
                  onChange={(e) => setFormData({ ...formData, values: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  placeholder="What values guide your decisions and actions?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Future Goals *
                </label>
                <textarea
                  value={formData.futureGoals}
                  onChange={(e) => setFormData({ ...formData, futureGoals: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  placeholder="What do you hope to achieve or experience in the future?"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Legacy *
                </label>
                <textarea
                  value={formData.legacy}
                  onChange={(e) => setFormData({ ...formData, legacy: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  placeholder="What do you want to be remembered for? What impact do you want to leave?"
                  required
                />
              </div>

              <div className="flex justify-between pt-6">
                <button
                  type="button"
                  onClick={() => router.push('/form/challenges')}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                >
                  Complete & Generate
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
