import { useState } from "react";
import ChemText from "../common/ChemText";

export default function QuizQuestion({ question }) {
  const [selected, setSelected] = useState(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  return (
    <div className="paper-shadow rounded-sm border border-paper-line bg-paper-50 p-5">
      <p className="mb-4 font-heading text-base font-semibold text-ink-900 sm:text-lg">
        <ChemText>{question.question}</ChemText>
      </p>

      <div className="flex flex-col gap-2">
        {question.options.map((option, index) => {
          const isSelected = selected === index;
          const isRightAnswer = index === question.correctIndex;

          let stateClasses = "border-paper-line bg-paper-50 hover:border-teal-400";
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
              className={`rounded-sm border px-4 py-2.5 text-left text-sm text-ink-800 transition-colors disabled:cursor-default sm:text-base ${stateClasses}`}
            >
              <ChemText>{option}</ChemText>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <>
          <p
            className={`mt-4 rounded-sm px-4 py-3 text-sm ${
              isCorrect ? "bg-correct-100 text-ink-900" : "bg-incorrect-100 text-ink-900"
            }`}
          >
            <span className="font-semibold">{isCorrect ? "Correct. " : "Not quite. "}</span>
            <ChemText>{question.explanation}</ChemText>
          </p>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="mt-2 font-body text-sm font-medium text-ink-700 underline decoration-dotted underline-offset-4 hover:text-teal-700"
          >
            Reset
          </button>
        </>
      )}
    </div>
  );
}
