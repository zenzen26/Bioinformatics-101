import { useState } from "react";

export default function QuizQuestion({ question }) {
  const [selected, setSelected] = useState(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  return (
    <div className="rounded-xl border border-mist-200 bg-white p-5">
      <p className="mb-4 font-heading text-base font-semibold text-ink-900 sm:text-lg">
        {question.question}
      </p>

      <div className="flex flex-col gap-2">
        {question.options.map((option, index) => {
          const isSelected = selected === index;
          const isRightAnswer = index === question.correctIndex;

          let stateClasses = "border-mist-200 bg-white hover:border-teal-400";
          if (isAnswered && isRightAnswer) {
            stateClasses = "border-correct-500 bg-correct-100";
          } else if (isAnswered && isSelected && !isRightAnswer) {
            stateClasses = "border-incorrect-500 bg-incorrect-100";
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isAnswered}
              onClick={() => setSelected(index)}
              className={`rounded-lg border px-4 py-2.5 text-left text-sm text-ink-800 transition-colors disabled:cursor-default sm:text-base ${stateClasses}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <p
          className={`mt-4 rounded-lg px-4 py-3 text-sm ${
            isCorrect ? "bg-correct-100 text-ink-900" : "bg-incorrect-100 text-ink-900"
          }`}
        >
          <span className="font-semibold">{isCorrect ? "Correct. " : "Not quite. "}</span>
          {question.explanation}
        </p>
      )}
    </div>
  );
}
