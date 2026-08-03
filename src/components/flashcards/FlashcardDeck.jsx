import Flashcard from "./Flashcard";

export default function FlashcardDeck({ cards }) {
  if (!cards?.length) return null;

  return (
    <section aria-labelledby="flashcards-heading" className="my-8">
      <h3 id="flashcards-heading" className="mb-4 font-heading text-lg font-bold text-ink-900 sm:text-xl">
        Flashcards
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Flashcard key={card.id} front={card.front} back={card.back} />
        ))}
      </div>
    </section>
  );
}
