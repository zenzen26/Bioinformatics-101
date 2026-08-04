import Flashcard from "./Flashcard";

export default function FlashcardDeck({ cards, id }) {
  if (!cards?.length) return null;

  return (
    <section id={id} aria-labelledby="flashcards-heading" className="my-8 scroll-mt-24">
      <h3
        id="flashcards-heading"
        className="underline-squiggle mb-6 inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl"
      >
        Flashcards
      </h3>
      <div className="grid grid-cols-1 items-start gap-5 pt-1 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Flashcard key={card.id} front={card.front} back={card.back} />
        ))}
      </div>
    </section>
  );
}
