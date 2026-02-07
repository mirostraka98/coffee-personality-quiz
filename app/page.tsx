"use client";

import { useState } from "react";
import { questions, PersonalityType } from "./data/quizData";
import QuizQuestion from "./components/QuizQuestion";
import Results from "./components/Results";
import Fireworks from "./components/Fireworks";

type QuizState = "welcome" | "questions" | "results";

const initialScores: Record<PersonalityType, number> = {
  "Bold Adventurer": 0,
  "Sweet Enthusiast": 0,
  "Night Owl": 0,
  "Indulgent Treat": 0,
};

export default function Home() {
  const [state, setState] = useState<QuizState>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({ ...initialScores });

  const handleStart = () => {
    setState("questions");
    setCurrentQuestion(0);
    setScores({ ...initialScores });
  };

  const handleAnswer = (answerIndex: number) => {
    const personality = questions[currentQuestion].answers[answerIndex].personality;
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setState("results");
    }
  };

  const handleRetake = () => {
    setState("welcome");
    setCurrentQuestion(0);
    setScores({ ...initialScores });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: "#0A0A0A" }}>
      {state === "welcome" && (
        <div className="text-center max-w-2xl mx-auto">
          <h1
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{
              background: "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-lg mx-auto">
            Answer 6 fun questions and discover which coffee matches your vibe.
            It only takes a minute!
          </p>
          <button
            onClick={handleStart}
            className="px-10 py-5 rounded-xl font-bold text-xl text-white cursor-pointer transition-all duration-200 border-0"
            style={{
              background: "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(255, 136, 68, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Start Quiz
          </button>
        </div>
      )}

      {state === "questions" && (
        <QuizQuestion
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {state === "results" && (
        <>
          <Fireworks duration={3000} />
          <Results
            scores={scores}
            totalQuestions={questions.length}
            onRetake={handleRetake}
          />
        </>
      )}
    </div>
  );
}
