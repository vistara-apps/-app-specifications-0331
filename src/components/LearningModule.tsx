import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { ArrowRight, ArrowLeft, CheckCircle, Star, Trophy, Target } from 'lucide-react';

interface LearningModuleProps {
  onComplete: () => void;
}

export default function LearningModule({ onComplete }: LearningModuleProps) {
  const { activeChild, updateChildProgress } = useUser();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);

  const lesson = {
    title: "Math Adventure: Addition Quest",
    subject: "math",
    difficulty: "Beginner",
    estimatedTime: "10 minutes",
    xpReward: 100,
    questions: [
      {
        id: 1,
        question: "What is 5 + 3?",
        type: "multiple-choice",
        options: ["6", "7", "8", "9"],
        correct: 2,
        explanation: "5 + 3 = 8. You can count: 5, 6, 7, 8!"
      },
      {
        id: 2,
        question: "Sarah has 4 apples. Her mom gives her 2 more. How many apples does Sarah have now?",
        type: "multiple-choice",
        options: ["5", "6", "7", "4"],
        correct: 1,
        explanation: "4 + 2 = 6 apples. Sarah now has 6 apples in total!"
      },
      {
        id: 3,
        question: "What is 10 + 5?",
        type: "multiple-choice",
        options: ["14", "15", "16", "17"],
        correct: 1,
        explanation: "10 + 5 = 15. Great job!"
      },
      {
        id: 4,
        question: "If you have 3 toys and find 4 more toys, how many toys do you have?",
        type: "multiple-choice",
        options: ["6", "7", "8", "9"],
        correct: 1,
        explanation: "3 + 4 = 7 toys. You found 4 more toys to add to your collection!"
      }
    ]
  };

  const currentQuestion = lesson.questions[currentStep];
  const isLastQuestion = currentStep === lesson.questions.length - 1;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    setShowResult(true);
    if (selectedAnswer === currentQuestion.correct) {
      setScore(score + 1);
      setEarnedXP(earnedXP + 25);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      handleCompleteLesson();
    } else {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleCompleteLesson = () => {
    const finalScore = (score / lesson.questions.length) * 100;
    if (activeChild) {
      updateChildProgress(activeChild.id, lesson.subject, finalScore);
    }
    
    // Show completion animation
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  const isCorrectAnswer = selectedAnswer === currentQuestion.correct;

  return (
    <div className="space-y-6">
      {/* Lesson Header */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
            <div className="flex items-center space-x-4 text-white/70 text-sm">
              <span>{lesson.difficulty}</span>
              <span>•</span>
              <span>{lesson.estimatedTime}</span>
              <span>•</span>
              <span>{lesson.xpReward} XP</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-secondary font-bold">
              {currentStep + 1} / {lesson.questions.length}
            </div>
            <div className="text-white/60 text-sm">Questions</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/20 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / lesson.questions.length) * 100}%` }}
          ></div>
        </div>

        {/* Score Display */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Star className="text-secondary" size={16} />
              <span className="text-white">Score: {score}/{lesson.questions.length}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Trophy className="text-accent" size={16} />
              <span className="text-white">XP: {earnedXP}</span>
            </div>
          </div>
          <button
            onClick={onComplete}
            className="text-white/60 hover:text-white transition-colors"
          >
            Exit Lesson
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-effect rounded-2xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
            🧮
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            Question {currentStep + 1}
          </h2>
          <p className="text-lg text-white leading-relaxed">
            {currentQuestion.question}
          </p>
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selectedAnswer === index
                  ? showResult
                    ? index === currentQuestion.correct
                      ? 'border-green-400 bg-green-400/20 text-white'
                      : 'border-red-400 bg-red-400/20 text-white'
                    : 'border-secondary bg-secondary/20 text-white'
                  : showResult && index === currentQuestion.correct
                  ? 'border-green-400 bg-green-400/20 text-white'
                  : 'border-white/20 bg-white/10 text-white hover:border-white/40'
              } ${showResult ? 'cursor-default' : 'cursor-pointer hover:scale-105'}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                  selectedAnswer === index
                    ? showResult
                      ? index === currentQuestion.correct
                        ? 'border-green-400 bg-green-400 text-white'
                        : 'border-red-400 bg-red-400 text-white'
                      : 'border-secondary bg-secondary text-white'
                    : showResult && index === currentQuestion.correct
                    ? 'border-green-400 bg-green-400 text-white'
                    : 'border-white/40'
                }`}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="font-medium">{option}</span>
                {showResult && index === currentQuestion.correct && (
                  <CheckCircle className="text-green-400 ml-auto" size={20} />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Result Explanation */}
        {showResult && (
          <div className={`p-4 rounded-xl mb-6 ${
            isCorrectAnswer ? 'bg-green-400/20 border border-green-400' : 'bg-red-400/20 border border-red-400'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              {isCorrectAnswer ? (
                <>
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="text-green-400 font-bold">Correct!</span>
                </>
              ) : (
                <>
                  <Target className="text-red-400" size={20} />
                  <span className="text-red-400 font-bold">Not quite right</span>
                </>
              )}
            </div>
            <p className="text-white text-sm">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={16} />
            <span>Previous</span>
          </button>

          {!showResult ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Submit Answer</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="flex items-center space-x-2 px-6 py-3 bg-secondary hover:bg-secondary/80 text-white rounded-lg transition-all"
            >
              <span>{isLastQuestion ? 'Complete Lesson' : 'Next Question'}</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Achievement Preview */}
      {earnedXP > 0 && showResult && (
        <div className="glass-effect rounded-2xl p-6">
          <div className="text-center">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="text-lg font-bold text-white mb-2">Great Progress!</h3>
            <p className="text-white/70 text-sm mb-4">
              You've earned {earnedXP} XP so far in this lesson!
            </p>
            {score === lesson.questions.length && (
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg inline-block">
                Perfect Score! 🌟 NFT Reward Unlocked!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}