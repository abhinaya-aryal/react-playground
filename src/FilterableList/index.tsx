import { useState, type SetStateAction } from "react";
import type { Food } from "./_types";
import { filterItems, foods } from "./_components/filterItems";

export default function FilterableList() {
  const [query, setQuery] = useState<string>("");
  const items = filterItems(foods, query);

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} />
      <hr />
      <List items={items} />
    </>
  );
}

type SearchBarProps = {
  query: string;
  setQuery: React.Dispatch<SetStateAction<string>>;
};

function SearchBar({ query, setQuery }: SearchBarProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }

  return (
    <label>
      Search: <input value={query} onChange={handleChange} />
    </label>
  );
}

type ListProps = {
  items: Food[];
};

function List({ items }: ListProps) {
  return (
    <table>
      <tbody>
        {items.map((food) => (
          <tr key={food.id}>
            <td>{food.name}</td>
            <td>{food.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
