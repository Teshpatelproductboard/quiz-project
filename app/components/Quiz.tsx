"use client";

import { useState } from "react";

type Personality = "Cozy Classic" | "Night Owl" | "Artisan Snob" | "Indulgent Treat";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface PersonalityResult {
  name: Personality;
  coffee: string;
  tagline: string;
  color: string;
}

const questions: Question[] = [
  {
    question: "What does your ideal Sunday morning look like?",
    answers: [
      { emoji: "🛋️", text: "Slow start, blanket, no plans", personality: "Cozy Classic" },
      { emoji: "🌙", text: "Still awake from Saturday night", personality: "Night Owl" },
      { emoji: "☕", text: "Farmers market, then a perfect pour-over at home", personality: "Artisan Snob" },
      { emoji: "🥞", text: "Stacked pancakes and something sweet", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "How do you take your vacation?",
    answers: [
      { emoji: "🏡", text: "Quiet rental, good books, zero agenda", personality: "Cozy Classic" },
      { emoji: "🌃", text: "City that never sleeps — dinner at midnight", personality: "Night Owl" },
      { emoji: "🗺️", text: "Local neighborhoods, hidden gems only", personality: "Artisan Snob" },
      { emoji: "🏖️", text: "All-inclusive resort, full spa day", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "What's your go-to work style?",
    answers: [
      { emoji: "🎧", text: "Headphones in, cozy corner, do not disturb", personality: "Cozy Classic" },
      { emoji: "🌙", text: "Best work happens after 10pm", personality: "Night Owl" },
      { emoji: "📐", text: "Deep focus, everything in its place, no distractions", personality: "Artisan Snob" },
      { emoji: "🍫", text: "Snacks on deck, comfort is productivity", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick your ideal Friday night:",
    answers: [
      { emoji: "🕯️", text: "Home, wine, something on Netflix", personality: "Cozy Classic" },
      { emoji: "🎉", text: "Out late, first one on the dance floor", personality: "Night Owl" },
      { emoji: "🍷", text: "Small dinner party, great conversation", personality: "Artisan Snob" },
      { emoji: "🍕", text: "Takeout, dessert, no regrets", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "What's your relationship with trends?",
    answers: [
      { emoji: "🤷", text: "I find what I like and stick with it", personality: "Cozy Classic" },
      { emoji: "🌑", text: "I'm ahead of trends before they exist", personality: "Night Owl" },
      { emoji: "🔍", text: "I do my research — I know the best version of everything", personality: "Artisan Snob" },
      { emoji: "💅", text: "If it's popular and delicious, I'm in", personality: "Indulgent Treat" },
    ],
  },
];

const personalityData: Record<Personality, PersonalityResult> = {
  "Cozy Classic": {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    color: "#f5a623",
  },
  "Night Owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    color: "#7c6aff",
  },
  "Artisan Snob": {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    color: "#f783c2",
  },
  "Indulgent Treat": {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    color: "#4ecdc4",
  },
};

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Personality[]>([]);
  const [selectedOption, setSelectedOption] = useState<Personality | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (personality: Personality) => {
    setSelectedOption(personality);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = [...selectedAnswers, selectedOption];
    setSelectedAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setSelectedOption(null);
    setShowResults(false);
  };

  const getResults = () => {
    const counts: Record<Personality, number> = {
      "Cozy Classic": 0,
      "Night Owl": 0,
      "Artisan Snob": 0,
      "Indulgent Treat": 0,
    };
    selectedAnswers.forEach((p) => counts[p]++);

    return (Object.keys(counts) as Personality[])
      .map((p) => ({
        ...personalityData[p],
        count: counts[p],
        percentage: Math.round((counts[p] / questions.length) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);
  };

  if (showResults) {
    const results = getResults();
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div
          className="w-full max-w-lg bg-white shadow-2xl p-12"
          style={{ borderRadius: "32px", fontFamily: "var(--font-nunito), sans-serif" }}
        >
          <h1 className="text-3xl font-black text-center text-gray-800 mb-2">Your Coffee Personality</h1>
          <p className="text-center text-gray-500 mb-8 font-medium">Here's your breakdown ☕</p>

          <div className="space-y-4 mb-8">
            {results.map((result, i) => (
              <div
                key={result.name}
                className="rounded-2xl p-4 border-2"
                style={{ borderColor: result.color, backgroundColor: `${result.color}15` }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-gray-800 text-lg">
                    {i === 0 && "✨ "}
                    {result.name}
                  </span>
                  <span className="font-black text-2xl" style={{ color: result.color }}>
                    {result.percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${result.percentage}%`, backgroundColor: result.color }}
                  />
                </div>
                <p className="text-gray-600 font-medium text-sm">
                  ☕ <span className="font-bold">{result.coffee}</span> — {result.tagline}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={handleRetake}
            className="w-full py-4 rounded-2xl text-white font-black text-lg transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(to right, #f783c2, #7c6aff)" }}
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div
        className="w-full max-w-lg bg-white shadow-2xl p-12"
        style={{ borderRadius: "32px", fontFamily: "var(--font-nunito), sans-serif" }}
      >
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {questions.map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full transition-colors"
              style={{
                backgroundColor:
                  i < currentQuestion ? "#7c6aff" : i === currentQuestion ? "#f783c2" : "#e5e7eb",
              }}
            />
          ))}
        </div>

        {/* Question counter */}
        <p className="text-center text-sm font-bold text-gray-400 mb-3 uppercase tracking-widest">
          Question {currentQuestion + 1} of {questions.length}
        </p>

        {/* Question */}
        <h2 className="text-2xl font-black text-center text-gray-800 mb-8 leading-snug">
          {question.question}
        </h2>

        {/* Answer options */}
        <div className="space-y-3 mb-8">
          {question.answers.map((answer) => {
            const isSelected = selectedOption === answer.personality;
            return (
              <button
                key={answer.personality}
                onClick={() => handleSelect(answer.personality)}
                className="w-full text-left px-5 py-4 rounded-2xl font-bold text-gray-700 transition-all border-2"
                style={{
                  backgroundColor: isSelected ? "#f3f0ff" : "#f8f6ff",
                  borderColor: isSelected ? "#7c6aff" : "transparent",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#f783c2";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "transparent";
                  }
                }}
              >
                <span className="mr-3 text-xl">{answer.emoji}</span>
                {answer.text}
              </button>
            );
          })}
        </div>

        {/* Next button */}
        <button
          onClick={handleNext}
          disabled={selectedOption === null}
          className="w-full py-4 rounded-2xl text-white font-black text-lg transition-opacity"
          style={{
            background: "linear-gradient(to right, #f783c2, #7c6aff)",
            opacity: selectedOption === null ? 0.4 : 1,
            cursor: selectedOption === null ? "not-allowed" : "pointer",
          }}
        >
          {currentQuestion < questions.length - 1 ? "Next →" : "See My Results ✨"}
        </button>
      </div>
    </div>
  );
}
