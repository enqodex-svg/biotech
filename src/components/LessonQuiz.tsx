"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/content/types";

export function LessonQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? 1 : 0);
  }, 0);

  return (
    <div className="quiz">
      {questions.map((question, index) => (
        <div className="quiz-question" key={question.question}>
          <p className="font-semibold">
            {index + 1}. {question.question}
          </p>
          <div className="quiz-options">
            {question.options.map((option, optionIndex) => (
              <label key={option} className="quiz-option">
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={optionIndex}
                  checked={answers[index] === optionIndex}
                  onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
                  disabled={submitted}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {submitted && (
            <p className={`tiny ${answers[index] === question.answer ? "text-emerald" : "text-rose"}`}>
              {answers[index] === question.answer ? "Correct." : "Not quite."} {question.explanation}
            </p>
          )}
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setSubmitted(true)}
          disabled={submitted && Object.keys(answers).length < questions.length}
        >
          Check answers
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setAnswers({});
            setSubmitted(false);
          }}
        >
          Reset quiz
        </button>
        {submitted && (
          <p className="quiz-result" aria-live="polite">
            Score: {score} / {questions.length}
          </p>
        )}
      </div>
    </div>
  );
}