import { useState } from "react";
import Flashcard from "./Flashcard";

export default function FlashcardDeck({ cards, id }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!cards?.length) return null;

  function goTo(next) {
    setIndex(((next % cards.length) + cards.length) % cards.length);
    setFlipped(false);
  }

  return (
    <section id={id} aria-labelledby="flashcards-heading" className="my-8 scroll-mt-24">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h3
          id="flashcards-heading"
          className="underline-squiggle inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl"
        >
          Flashcards
        </h3>
        <p className="font-body text-xs font-medium text-sub-500">
          {index + 1} / {cards.length}
        </p>
      </div>

      <div className="mx-auto max-w-xl">
        <Flashcard
          front={cards[index].front}
          back={cards[index].back}
          flipped={flipped}
          onToggle={() => setFlipped((v) => !v)}
        />

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="font-body text-sm font-medium text-ink-700 hover:text-teal-700"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="font-body text-sm font-medium text-ink-700 hover:text-teal-700"
          >
            Next →
          </button>
        </div>

        <nav aria-label="Jump to flashcard" className="mt-4 flex flex-wrap justify-center gap-1.5">
          {cards.map((card, i) => (
            <button
              key={card.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index}
              aria-label={`Card ${i + 1} of ${cards.length}`}
              className={`flex h-6 w-6 items-center justify-center rounded-full font-body text-[0.65rem] font-semibold transition-colors ${
                i === index
                  ? "bg-teal-600 text-white"
                  : "border border-paper-line text-sub-500 hover:border-teal-400 hover:text-teal-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
