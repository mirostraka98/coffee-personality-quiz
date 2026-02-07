"use client";

import { PersonalityType, personalities } from "../data/quizData";

interface ResultsProps {
  scores: Record<PersonalityType, number>;
  totalQuestions: number;
  onRetake: () => void;
}

export default function Results({ scores, totalQuestions, onRetake }: ResultsProps) {
  const sorted = Object.entries(scores)
    .map(([name, count]) => ({
      name: name as PersonalityType,
      count,
      percentage: Math.round((count / totalQuestions) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const topResult = sorted[0];
  const topPersonality = personalities[topResult.name];

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      {/* Top result */}
      <div className="mb-4">
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">
          Your coffee personality is...
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold mb-3"
          style={{
            background: "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {topResult.name}
        </h2>
        <p className="text-xl text-gray-300 mb-1">
          ☕ {topPersonality.coffee}
        </p>
        <p className="text-gray-400 italic">
          &ldquo;{topPersonality.tagline}&rdquo;
        </p>
      </div>

      {/* All percentages */}
      <div className="mt-10 space-y-4">
        {sorted.map((result, index) => {
          const personality = personalities[result.name];
          const isTop = index === 0;

          return (
            <div
              key={result.name}
              className="rounded-xl p-5 border text-left"
              style={{
                backgroundColor: "#141414",
                borderColor: isTop ? "#FF8844" : "#2A2A2A",
                boxShadow: isTop ? "0 0 20px rgba(255, 136, 68, 0.1)" : "none",
              }}
            >
              <div className="flex justify-between items-center mb-1">
                <div>
                  <span
                    className="font-bold text-lg"
                    style={{
                      color: isTop ? "#FF8844" : "#ffffff",
                    }}
                  >
                    {result.name}
                  </span>
                  <span className="text-gray-500 text-sm ml-3">
                    {personality.coffee}
                  </span>
                </div>
                <span
                  className="font-bold text-lg"
                  style={{
                    color: isTop ? "#FF8844" : "#ffffff",
                  }}
                >
                  {result.percentage}%
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-3 italic">
                &ldquo;{personality.tagline}&rdquo;
              </p>
              {/* Percentage bar */}
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: "#2A2A2A" }}>
                <div
                  className="h-2 rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${result.percentage}%`,
                    background: isTop
                      ? "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)"
                      : "#555555",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Retake button */}
      <button
        onClick={onRetake}
        className="mt-10 px-8 py-4 rounded-xl font-bold text-lg text-white cursor-pointer transition-all duration-200 border-0"
        style={{
          background: "linear-gradient(90deg, #FF4444, #FF8844, #FFCC44)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 136, 68, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        Retake Quiz
      </button>
    </div>
  );
}
