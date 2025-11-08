"use client";
// src/app/preview/page.js

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";

export default function Preview() {
  const router = useRouter();
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(-1); // -1 = écran d’attente
  const [showResult, setShowResult] = useState(false);

  // Thème simple
  const selectedTheme = useMemo(
    () => ({ primary: "#603494" }),
    []
  );

  // Récupération du quiz depuis sessionStorage
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("preview_quiz");
      if (raw) setQuiz(JSON.parse(raw));
    } catch {}
  }, []);

  // Raccourcis clavier
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") router.back();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const next = () => {
    if (!quiz) return;
    if (showResult) {
      if (currentIndex < quiz.questions.length - 1) {
        setCurrentIndex((i) => i + 1);
        setShowResult(false);
      }
    } else {
      setShowResult(true);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setShowResult(false);
    }
  };

  if (!quiz) {
    return (
      <div className="flex items-center justify-center h-screen">
        ❌ Aucun quiz chargé
      </div>
    );
  }

  if (currentIndex === -1) {
    return (
      <div className="flex items-center justify-center h-screen bg-blue-800 text-white text-2xl">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-white" />
        <span className="ml-4">Chargement de l’aperçu...</span>
        <button
          onClick={() => setCurrentIndex(0)}
          className="absolute bottom-10 bg-white text-blue-800 px-4 py-2 rounded-lg"
        >
          Démarrer
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentIndex];

  return (
    <div
      className="relative h-screen w-full text-white px-2 py-2 flex flex-col items-center justify-between"
      style={{ backgroundColor: selectedTheme.primary }}
    >
      {/* Question */}
      <h2 className="text-4xl font-bold mb-8 bg-white text-[#603494] p-4 rounded-lg">
        {question.question}
      </h2>

      {/* Stats simulées */}
      {showResult && (
        <div className="flex gap-4 mt-6">
          {question.options.map((_, i) => (
            <div
              key={i}
              className={`w-16 h-16 flex items-center justify-center rounded-lg text-white font-bold ${
                ["bg-blue-500", "bg-red-500", "bg-green-500", "bg-yellow-500"][i % 4]
              }`}
            >
              {Math.floor(Math.random() * 20)}
            </div>
          ))}
        </div>
      )}

      {/* Options */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {question.options.map((opt, i) => {
          const isCorrect = question.correct[i];
          const baseColors = ["bg-red-500", "bg-blue-500", "bg-yellow-500", "bg-green-500"];
          let classes = baseColors[i % baseColors.length];

          if (showResult) {
            classes += isCorrect ? " brightness-110 border-2 border-white" : " opacity-60";
          }

          return (
            <div
              key={i}
              className={`relative p-6 rounded-lg text-xl font-semibold flex items-center justify-center text-white transition-all duration-300 ${classes}`}
            >
              <span>{opt}</span>
              {showResult && (
                <i
                  className={`absolute top-2 right-2 text-2xl ${
                    isCorrect
                      ? "ri-checkbox-circle-line text-white"
                      : "ri-close-circle-line text-white/80"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Contrôles */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/80 px-6 py-3 rounded-full">
        <button onClick={() => router.back()} className="text-white font-semibold">
          Quitter
        </button>
        <button onClick={prev} className="text-white">
          ⬅
        </button>
        <span className="text-white">
          {currentIndex + 1}/{quiz.questions.length}
        </span>
        <button onClick={next} className="text-white">
          ➡
        </button>
      </div>
    </div>
  );
}
