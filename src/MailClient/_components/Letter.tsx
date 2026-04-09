import type { Letter } from "../_types";

type LetterProps = {
  letter: Letter;
  isHighlighted: boolean;
  onHover: (letter: Letter) => void;
  onToggleStar: (letter: Letter) => void;
  onToggle: (letter: Letter) => void;
};

export default function Letter({
  letter,
  isHighlighted,
  onHover,
  onToggleStar,
  onToggle,
}: LetterProps) {
  const isSelected = letter.isSelected;

  return (
    <li
      className={isHighlighted || isSelected ? "highlighted" : ""}
      onFocus={() => {
        onHover(letter);
      }}
      onPointerMove={() => {
        onHover(letter);
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => {
            onToggle(letter);
          }}
        />
        <button
          onClick={() => {
            onToggleStar(letter);
          }}
        >
          {letter.isStarred ? "Unstar" : "Star"}
        </button>
        {letter.subject}
      </label>
    </li>
  );
}
