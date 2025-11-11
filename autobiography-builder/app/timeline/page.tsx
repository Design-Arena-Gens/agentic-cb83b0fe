'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface TimelineEvent {
  year: string;
  title: string;
  category: string;
  description: string;
  color: string;
}

export default function TimelinePage() {
  const router = useRouter();
  const [events, setEvents] = useState<TimelineEvent[]>([]);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/auth/signin');
      return;
    }

    const personalInfo = JSON.parse(localStorage.getItem('personalInfo') || '{}');
    const childhood = JSON.parse(localStorage.getItem('childhood') || '{}');
    const education = JSON.parse(localStorage.getItem('education') || '{}');
    const career = JSON.parse(localStorage.getItem('career') || '{}');
    const challenges = JSON.parse(localStorage.getItem('challenges') || '{}');

    const timelineEvents: TimelineEvent[] = [];

    if (personalInfo.dateOfBirth) {
      timelineEvents.push({
        year: new Date(personalInfo.dateOfBirth).getFullYear().toString(),
        title: 'Born',
        category: 'Personal',
        description: `Born in ${personalInfo.birthPlace || 'unknown location'}`,
        color: 'bg-purple-500'
      });
    }

    if (childhood.earlyMemories) {
      const birthYear = personalInfo.dateOfBirth ? new Date(personalInfo.dateOfBirth).getFullYear() : 2000;
      timelineEvents.push({
        year: (birthYear + 5).toString(),
        title: 'Childhood',
        category: 'Personal',
        description: childhood.earlyMemories.substring(0, 100) + '...',
        color: 'bg-blue-500'
      });
    }

    if (education.schools) {
      const birthYear = personalInfo.dateOfBirth ? new Date(personalInfo.dateOfBirth).getFullYear() : 2000;
      timelineEvents.push({
        year: (birthYear + 18).toString(),
        title: 'Education',
        category: 'Education',
        description: education.schools.substring(0, 100) + '...',
        color: 'bg-green-500'
      });
    }

    if (career.jobs) {
      const birthYear = personalInfo.dateOfBirth ? new Date(personalInfo.dateOfBirth).getFullYear() : 2000;
      timelineEvents.push({
        year: (birthYear + 22).toString(),
        title: 'Career Start',
        category: 'Career',
        description: career.jobs.substring(0, 100) + '...',
        color: 'bg-yellow-500'
      });
    }

    if (challenges.difficulties) {
      const birthYear = personalInfo.dateOfBirth ? new Date(personalInfo.dateOfBirth).getFullYear() : 2000;
      timelineEvents.push({
        year: (birthYear + 30).toString(),
        title: 'Challenges Overcome',
        category: 'Personal Growth',
        description: challenges.difficulties.substring(0, 100) + '...',
        color: 'bg-red-500'
      });
    }

    setEvents(timelineEvents.sort((a, b) => parseInt(a.year) - parseInt(b.year)));
  }, [router]);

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
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Life Timeline</h1>
            <p className="text-gray-600">A visual journey through your life events</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            {events.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-600 mb-4">No timeline events yet</p>
                <Link
                  href="/form/personal-info"
                  className="text-purple-600 hover:text-purple-700 font-medium"
                >
                  Start filling out your story
                </Link>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>

                <div className="space-y-8">
                  {events.map((event, index) => (
                    <div key={index} className="relative pl-20">
                      <div className={`absolute left-5 w-6 h-6 rounded-full ${event.color} border-4 border-white`}></div>
                      <div className="bg-gray-50 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="text-sm font-semibold text-purple-600 mb-1">{event.year}</div>
                            <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
                          </div>
                          <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-gray-600">
                            {event.category}
                          </span>
                        </div>
                        <p className="text-gray-600">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
