export type ExerciseType = 'SELECT' | 'SCRAMBLE' | 'FILL' | 'MATCH';

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string; // The main text or question
  target: string; // The correct answer (or ordered sentence)
  choices?: string[]; // Distractors for SELECT/FILL
  image?: string; // Optional image prompt for AI generation
  audioText?: string; // Spanish text for text-to-speech
  scrambledWords?: string[]; // For scramble type
}

export interface Level {
  id: number;
  title: string;
  description: string;
  exercises: Exercise[];
}

export interface WordPair {
  id: string;
  hy: string; // Armenian
  es: string; // Spanish
}
