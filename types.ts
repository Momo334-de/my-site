export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number; // 0-based index
  explanation?: string;
}

export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED',
}

export interface QuizState {
  gameState: GameState;
  currentQuestionIndex: number;
  score: number;
  answers: number[]; // Stores user's selected index for each question
  shuffledQuestions: Question[];
}