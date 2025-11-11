export interface PersonalInfo {
  fullName: string;
  dateOfBirth: string;
  birthPlace: string;
  background: string;
}

export interface ChildhoodMemories {
  earlyMemories: string;
  favoriteActivities: string;
  importantPeople: string;
  challenges: string;
}

export interface Education {
  schools: string;
  favoriteSubjects: string;
  achievements: string;
  mentors: string;
}

export interface Career {
  jobs: string;
  achievements: string;
  skills: string;
  proudestMoments: string;
}

export interface Family {
  relationships: string;
  importantPeople: string;
  values: string;
}

export interface Challenges {
  difficulties: string;
  lessons: string;
  growth: string;
}

export interface Dreams {
  beliefs: string;
  values: string;
  futureGoals: string;
  legacy: string;
}

export interface AutobiographyData {
  userId: string;
  personalInfo: PersonalInfo;
  childhood: ChildhoodMemories;
  education: Education;
  career: Career;
  family: Family;
  challenges: Challenges;
  dreams: Dreams;
  createdAt: string;
  updatedAt: string;
}

export interface GeneratedStory {
  id: string;
  userId: string;
  content: string;
  style: 'emotional' | 'professional' | 'simple' | 'poetic';
  title: string;
  coverStyle: string;
  createdAt: string;
}

export type WritingStyle = 'emotional' | 'professional' | 'simple' | 'poetic';
