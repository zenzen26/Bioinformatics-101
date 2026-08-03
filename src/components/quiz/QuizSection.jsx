import QuizQuestion from "./QuizQuestion";

export default function QuizSection({ questions }) {
  if (!questions?.length) return null;

  return (
    <section aria-labelledby="quiz-heading" className="my-8">
      <h3
        id="quiz-heading"
        className="underline-squiggle mb-6 inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl"
      >
        Check your understanding
      </h3>
      <div className="flex flex-col gap-4">
        {questions.map((question) => (
          <QuizQuestion key={question.id} question={question} />
        ))}
      </div>
    </section>
  );
}
