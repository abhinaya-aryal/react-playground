import { useState } from "react";
import Letter from "./_components/Letter";
import type { Letter as TLetter } from "./_types.js";
import { initialLetters } from "./_components/data";

export default function MailClient() {
  const [letters, setLetters] = useState<TLetter[]>(initialLetters);
  const [highlightedId, setHighlightedId] = useState<number | null>(null);

  function handleHover(letter: TLetter) {
    setHighlightedId(letter.id);
  }

  function handleStar(starred: TLetter) {
    setLetters(
      letters.map((letter) => {
        if (letter.id === starred.id) {
          return {
            ...letter,
            isStarred: !letter.isStarred,
          };
        } else {
          return letter;
        }
      }),
    );
  }

  function handleToggle(checked: TLetter) {
    setLetters(
      letters.map((letter) => {
        if (letter.id === checked.id) {
          return {
            ...letter,
            isSelected: !letter.isSelected,
          };
        } else {
          return letter;
        }
      }),
    );
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map((letter) => (
          <Letter
            key={letter.id}
            letter={letter}
            isHighlighted={letter.id === highlightedId}
            onHover={handleHover}
            onToggleStar={handleStar}
            onToggle={handleToggle}
          />
        ))}
        <hr />
        <p>
          <b>You selected {"selectedCount"} letters</b>
        </p>
      </ul>
    </>
  );
}
