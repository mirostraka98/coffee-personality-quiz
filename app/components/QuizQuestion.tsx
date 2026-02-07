"use client";

import { Question } from "../data/quizData";

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (personalityIndex: number) => void;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuizQuestionProps) {
  const progress = ((questionNumber) / totalQuestions) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Question {questionNumber} of {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 rounded-full" style={{ backgroundColor: "#2A2A2A" }}>
          <div
            className="h-2 rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)",
            }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
        {question.question}
      </h2>

      {/* Answer options */}
      <div className="grid gap-4">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            className="w-full text-left p-5 rounded-xl border transition-all duration-200 cursor-pointer group"
            style={{
              backgroundColor: "#141414",
              borderColor: "#2A2A2A",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#FF8844";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(255, 136, 68, 0.15)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#2A2A2A";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span className="text-xl mr-3">{answer.emoji}</span>
            <span className="text-lg text-gray-200 group-hover:text-white">
              {answer.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
