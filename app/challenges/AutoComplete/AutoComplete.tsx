import { useState } from "react";
import { useAutocomplete } from "./useAutocomplete";
import { Suggestions } from "./Suggestions";

/**
 * Requirements:
 * - Text input that shows suggestion dropdown based on the query.
 * - AutoComplete is the presentational component.
 * - Fetching logic can lie inside the useAutocomplete.js hook.
 * - Suggestions is another presentational component that will take the input and display it.
 *
 */

export const AutoComplete = () => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const suggestions = useAutocomplete(query);

  const onTextInput = (e: any) => {
    setQuery(e.target.value);
  };

  const onItemClick = (index: number) => {
    const value = suggestions[index];
    console.log(`Item ${value} clicked`);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    }

    if (e.key === "Enter" && activeIndex >= 0) {
      onItemClick(activeIndex);
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <input
        id="auto-complete"
        type="text"
        onChange={onTextInput}
        value={query}
      />
      <Suggestions
        activeIndex={activeIndex}
        values={suggestions}
        onItemClick={onItemClick}
      />
    </div>
  );
};
