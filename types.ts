
export enum Step {
  Sowing = 1,
  Tilling = 2,
  Harvesting = 3,
  Threshing = 4,
  Milling = 5,
  BranRemoval = 6,
  Polishing = 7,
  Cooking = 8,
  Eating = 9
}

export enum ViewMode {
  Interaction = 'interaction',
  Quiz = 'quiz'
}

export interface QuizData {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StepInfo {
  id: Step;
  title: string;
  description: string;
  actionLabel: string;
  emoji: string;
  color: string;
}

export interface GameState {
  currentStep: Step;
  viewMode: ViewMode;
  isComplete: boolean;
  score: number;
  aiComment: string;
  currentQuiz: QuizData | null;
}
