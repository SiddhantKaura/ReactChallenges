import React from "react";

interface SuggestionsProps {
  values: string[];
  activeIndex: null | number;
  onItemClick: (index: number) => void;
}

export const Suggestions: React.FC<SuggestionsProps> = (props) => {
  const { values, activeIndex, onItemClick } = props;

  return (
    <div tabIndex={0}>
      {values.map((suggestion, index) => (
        <div
          key={index}
          onClick={() => onItemClick(index)}
          style={activeIndex == index ? { background: "lightblue" } : {}}
        >
          {suggestion}
        </div>
      ))}
    </div>
  );
};
