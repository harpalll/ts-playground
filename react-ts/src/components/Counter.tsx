import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const handleClick = () => {
    setCount((count) => count + 1);
  };

  return (
    <>
      <div>
        <p>Cups Ordered: {count}</p>
        <button onClick={handleClick}>Increase</button>
      </div>
    </>
  );
};
