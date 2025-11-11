import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AutobiographyData, WritingStyle } from '@/types/autobiography';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { data, style }: { data: AutobiographyData; style: WritingStyle } = await request.json();

    const styleInstructions = {
      emotional: "Write in a deeply emotional and heartfelt tone, focusing on feelings and personal connections.",
      professional: "Write in a professional and polished tone, emphasizing achievements and career milestones.",
      simple: "Write in a clear and straightforward manner, easy to understand for all audiences.",
      poetic: "Write in a poetic and literary style, using metaphors and beautiful imagery."
    };

    const prompt = `
You are a professional autobiography writer. Create a compelling autobiography based on the following information.
Write in a ${style} style: ${styleInstructions[style]}

Personal Information:
- Name: ${data.personalInfo.fullName}
- Date of Birth: ${data.personalInfo.dateOfBirth}
- Birthplace: ${data.personalInfo.birthPlace}
- Background: ${data.personalInfo.background}

Childhood Memories:
- Early Memories: ${data.childhood.earlyMemories}
- Favorite Activities: ${data.childhood.favoriteActivities}
- Important People: ${data.childhood.importantPeople}
- Challenges: ${data.childhood.challenges}

Education Journey:
- Schools: ${data.education.schools}
- Favorite Subjects: ${data.education.favoriteSubjects}
- Achievements: ${data.education.achievements}
- Mentors: ${data.education.mentors}

Career & Achievements:
- Jobs: ${data.career.jobs}
- Achievements: ${data.career.achievements}
- Skills: ${data.career.skills}
- Proudest Moments: ${data.career.proudestMoments}

Family & Relationships:
- Relationships: ${data.family.relationships}
- Important People: ${data.family.importantPeople}
- Values: ${data.family.values}

Life Challenges & Lessons:
- Difficulties: ${data.challenges.difficulties}
- Lessons: ${data.challenges.lessons}
- Growth: ${data.challenges.growth}

Dreams & Future:
- Beliefs: ${data.dreams.beliefs}
- Values: ${data.dreams.values}
- Future Goals: ${data.dreams.futureGoals}
- Legacy: ${data.dreams.legacy}

Please write a complete, well-structured autobiography that flows naturally from childhood to present day.
Include chapter divisions and make it engaging and authentic. Aim for about 2000-3000 words.
`;

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const story = response.text();

    return NextResponse.json({ story });
  } catch (error) {
    console.error('Error generating story:', error);
    return NextResponse.json(
      { error: 'Failed to generate story' },
      { status: 500 }
    );
  }
}
