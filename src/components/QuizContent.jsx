"use client";

// src/components/QuizoraQuestion.jsx
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from 'react-i18next'

const QUESTION_MAX_LENGTH = 150;
const MAX_LENGTH = 80;

// 4 réponses de base + 2 supplémentaires (couleurs statiques)
const baseAnswersConfig = [
  { shape: "▲", placeholder: "answer1", activeBg: "bg-blue-500", idleText: "text-blue-600" },
  { shape: "◆", placeholder: "answer2", activeBg: "bg-red-500", idleText: "text-red-600" },
  { shape: "■", placeholder: "answer3", activeBg: "bg-green-500", idleText: "text-green-600" },
  { shape: "●", placeholder: "answer4", activeBg: "bg-yellow-500", idleText: "text-yellow-600" },
];

const extraAnswersConfig = [
  { shape: "⬟", placeholder: "answer5", activeBg: "bg-purple-500", idleText: "text-purple-600" },
  { shape: "⬢", placeholder: "answer6", activeBg: "bg-orange-500", idleText: "text-orange-600" },
];

export default function QuizContent({ question, setQuestion }) {
  const { t } = useTranslation()
  const [answersConfig, setAnswersConfig] = useState(
    question.options?.length > 4 ? [...baseAnswersConfig, ...extraAnswersConfig] : baseAnswersConfig
  );
  const [answers, setAnswers] = useState(() => (question.options?.length ? question.options : ["", "", "", ""]));
  const [correctAnswers, setCorrectAnswers] = useState(() =>
    question.correct?.length ? question.correct : [false, false, false, false]
  );
  const [extraAdded, setExtraAdded] = useState(() => question.options?.length > 4);

  const debounce = useRef(null);

  // Restaure / normalise l'état depuis la question parent
  useEffect(() => {
    const restoredAnswers = question.options?.length ? question.options : ["", "", "", ""];
    const restoredCorrect = question.correct?.length ? question.correct : [false, false, false, false];

    const len = Math.min(restoredAnswers.length, restoredCorrect.length);

    const paddedAnswers = [...restoredAnswers.slice(0, len), ...Array(Math.max(0, 4 - len)).fill("")];
    const paddedCorrect = [...restoredCorrect.slice(0, len), ...Array(Math.max(0, 4 - len)).fill(false)];

    setAnswers(paddedAnswers);
    setCorrectAnswers(paddedCorrect);

    if (restoredAnswers.length > 4) {
      setAnswersConfig([...baseAnswersConfig, ...extraAnswersConfig]);
      setExtraAdded(true);
    } else {
      setAnswersConfig(baseAnswersConfig);
      setExtraAdded(false);
    }
  }, [question]);

  // Sync parent + calcul automatique de la limite (debounce)
  useEffect(() => {
    if (debounce.current) clearTimeout(debounce.current);

    debounce.current = setTimeout(() => {
      const correctCount = correctAnswers.filter(Boolean).length;
      const limit = correctCount > 1 ? "many_answers" : "one_answer";

      setQuestion({
        ...question,
        options: answers.slice(0, extraAdded ? 6 : 4),
        correct: correctAnswers.slice(0, extraAdded ? 6 : 4),
        limit,
      });
    }, 250);

    return () => clearTimeout(debounce.current);
  }, [answers, correctAnswers, extraAdded, question, setQuestion]);

  const handleChange = (index, value) => {
    if (value.length > MAX_LENGTH) return;

    const newAnswers = [...answers];
    newAnswers[index] = value;

    const newCorrect = [...correctAnswers];
    if (value.trim() === "") newCorrect[index] = false;

    setAnswers(newAnswers);
    setCorrectAnswers(newCorrect);
  };

  const toggleCorrect = (index) => {
    const next = [...correctAnswers];
    next[index] = !next[index];
    setCorrectAnswers(next);
  };

  const toggleExtraAnswers = () => {
    if (extraAdded) {
      setAnswersConfig(baseAnswersConfig);
      setAnswers(answers.slice(0, 4));
      setCorrectAnswers(correctAnswers.slice(0, 4));
      setExtraAdded(false);
    } else {
      setAnswersConfig([...baseAnswersConfig, ...extraAnswersConfig]);
      setAnswers([...answers.slice(0, 4), "", ""]);
      setCorrectAnswers([...correctAnswers.slice(0, 4), false, false]);
      setExtraAdded(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full mt-4">

      <h2 className="text-4xl font-bold text-white text-center">{t('question')} {t('MCQ')}</h2>

      {/* Question */}
      <div className="relative w-full mb-8">
        <input
          type="text"
          value={question.question || ""}
          onChange={(e) => {
            if (e.target.value.length <= QUESTION_MAX_LENGTH) {
              setQuestion({ ...question, question: e.target.value });
            }
          }}
          placeholder={t('write_question')}
          className="w-full p-3 rounded-md focus:outline-none bg-white text-gray-600 text-center text-2xl shadow-sm"
        />
        {question.question?.trim().length > 0 && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">
            {QUESTION_MAX_LENGTH - (question.question?.length || 0)}
          </span>
        )}
      </div>

      {/* Réponses */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {answersConfig.map((conf, index) => {
          const answer = answers[index] ?? "";
          const hasText = answer.trim().length > 0;
          const isChecked = correctAnswers[index] ?? false;

          return (
            <div
              key={index}
              className={`flex items-center justify-between rounded-md p-3 shadow-md transition-colors ${
                hasText ? `${conf.activeBg} text-white` : "bg-white border"
              }`}
            >
              <span className={`mr-2 font-bold text-3xl ${hasText ? "text-white" : conf.idleText}`}>{conf.shape}</span>

              <input
                type="text"
                value={answer}
                onChange={(e) => handleChange(index, e.target.value)}
                placeholder={t(conf.placeholder)}
                className={`flex-1 bg-transparent text-white h-[100px] outline-none ${
                  hasText ? "placeholder-white" : "placeholder-gray-400"
                }`}
              />

              {hasText && (
                <div className="relative flex items-center gap-2 ml-2">
                  <span className="absolute top-[-30px] right-[7px] text-sm font-semibold">
                    {MAX_LENGTH - answer.length}
                  </span>
                  <input type="checkbox" checked={isChecked} onChange={() => toggleCorrect(index)} className="w-5 h-5 cursor-pointer" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Extra answers  
      <button
        onClick={toggleExtraAnswers}
        className="text-white border border-white px-5 py-2.5 rounded-lg font-semibold mt-2 hover:bg-blue-700 hover:text-white transition"
      >
        {extraAdded ? t("remove_extra_answers") : t("add_extra_answers")}
      </button>*/} 
    </div>
  );
}
