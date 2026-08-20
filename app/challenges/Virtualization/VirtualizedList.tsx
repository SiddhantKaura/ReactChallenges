import { useState } from "react";

export const VirtualizedList = ({
  items = Array.from({ length: 10000 }, (_, index) => index + 1),
}) => {
  const [startIndex, setStartIndex] = useState(0);

  const height = 400;
  const width = 200;
  const itemHeight = 40;

  const numberOfItems = height / itemHeight;

  const onScroll = (e) => {
    const newStartIndex = Math.ceil(e.target.scrollTop / itemHeight);
    setStartIndex(newStartIndex);
  };

  const filteredItems = items.slice(startIndex, startIndex + numberOfItems);
  console.log(filteredItems, " here");

  return (
    <div style={{ height, width, overflow: "scroll" }} onScroll={onScroll}>
      <div style={{ height: itemHeight * items.length, position: "relative" }}>
        {filteredItems.map((val) => (
          <div
            style={{
              height: itemHeight,
              position: "absolute",
              top: (val - 1) * itemHeight,
            }}
          >
            Item: {val}
          </div>
        ))}
      </div>
    </div>
  );
};
