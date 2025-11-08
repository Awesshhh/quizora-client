"use client";

import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next'

const colorClasses = {
  green: "bg-green-500 text-white",
  red: "bg-red-500 text-white",
};

export default function TrueFalseContent({ question, setQuestion }) {
  const { t } = useTranslation()
  const QUESTION_MAX_LENGTH = 150;


  const handleSelect = (index) => {
    const correct = [false, false];
    correct[index] = true;

    setQuestion({
      ...question,
      correct,
      options: ["true", "false"],
      limit: "one_answer",
    });
  };

  const answersConfig = [
    { color: "green", label: "true", icon: "▲" },
    { color: "red", label: "false", icon: "◆" },
  ];

  return (
    <div className="flex flex-col items-center gap-4 w-full mt-4">
      <h2 className="text-4xl font-bold text-white text-center">{t("question")} {t("True/False")}</h2>

      <div className="relative w-full mb-8">
        <input
          type="text"
          value={question.question || ""}
          onChange={(e) => {
            if (e.target.value.length <= QUESTION_MAX_LENGTH) {
              setQuestion({ ...question, question: e.target.value });
            }
          }}
          placeholder={t("write_question")}
          className="w-full p-3 rounded-md focus:outline-none bg-white text-gray-600 text-center text-2xl shadow-sm"
        />
        {question.question?.trim().length > 0 && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">
            {QUESTION_MAX_LENGTH - question.question.length}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        {answersConfig.map((conf, index) => (
          <div
            key={index}
            className={`flex items-center justify-between rounded-md p-6 shadow-md transition-colors ${colorClasses[conf.color]}`}
          >
            <div className="flex items-center">
              <span className="text-3xl">{conf.icon}</span>
              <span className="font-bold text-xl text-white ml-4">{t(conf.label)}</span>
            </div>
            <div className="flex items-center gap-2 ml-2">
              <input
                type="radio"
                name={`true-false-answer-${question.id || question._localId || index}`}
                checked={question.correct[index] || false}
                onChange={() => handleSelect(index)}
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}