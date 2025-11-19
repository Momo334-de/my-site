import React, { useState, useEffect } from 'react';
import { GameState, QuizState } from './types';
import { questions } from './data/questions';
import StartScreen from './components/StartScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultScreen from './components/ResultScreen';

// Helper to shuffle array
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    gameState: GameState.START,
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    shuffledQuestions: [],
  });

  const startQuiz = () => {
    // We shuffle the questions every time we start a new game
    const shuffled = shuffleArray(questions);
    setQuizState({
      gameState: GameState.PLAYING,
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      shuffledQuestions: shuffled,
    });
  };

  const handleAnswer = (selectedIndex: number) => {
    const currentQuestion = quizState.shuffledQuestions[quizState.currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correctAnswerIndex;

    const nextAnswers = [...quizState.answers, selectedIndex];
    const nextScore = isCorrect ? quizState.score + 1 : quizState.score;

    if (quizState.currentQuestionIndex + 1 < quizState.shuffledQuestions.length) {
      setQuizState(prev => ({
        ...prev,
        score: nextScore,
        answers: nextAnswers,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }));
    } else {
      setQuizState(prev => ({
        ...prev,
        score: nextScore,
        answers: nextAnswers,
        gameState: GameState.FINISHED,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <span className="font-bold text-lg tracking-tight text-slate-800">TAALIM Quiz</span>
          </div>
          <div className="text-xs font-semibold bg-slate-100 px-3 py-1 rounded-full text-slate-600">
            Didactique SVT
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center p-4">
        {quizState.gameState === GameState.START && (
          <StartScreen 
            onStart={startQuiz} 
            totalQuestions={questions.length} 
          />
        )}

        {quizState.gameState === GameState.PLAYING && (
          <QuestionScreen
            question={quizState.shuffledQuestions[quizState.currentQuestionIndex]}
            currentIndex={quizState.currentQuestionIndex}
            totalQuestions={quizState.shuffledQuestions.length}
            onAnswer={handleAnswer}
          />
        )}

        {quizState.gameState === GameState.FINISHED && (
          <ResultScreen
            score={quizState.score}
            totalQuestions={quizState.shuffledQuestions.length}
            questions={quizState.shuffledQuestions}
            userAnswers={quizState.answers}
            onRetry={startQuiz}
          />
        )}
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© 2024 Préparation TAALIM. Réalisé pour les futurs enseignants.</p>
      </footer>
    </div>
  );
};

export default App;