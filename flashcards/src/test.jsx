/*import { useState } from "react";
// component con
function FlashCard({ word, definition }) {
  return (
    <div className="flashcard-box">
      <div className="flashcard-word">{word}</div>
      <div className="flashcard-definition">{definition}</div>
    </div>
  );
}
function StatusBar({ current, total, onPrev, onNext }) {
  return (
    <div id="statusBar">
      <button disabled={current === 1} onClick={onPrev}>
        Back
      </button>
      <strong>{current}</strong> <span>{total}</span>
      <button disabled={current === total} onClick={onNext}>
        Next
      </button>
    </div>
  );
}
// component cha
export default function FlashcardsApp() {
  const cards = [
    { word: "word", definition: "definition" },
    { word: "apple", definition: "quả táo" },
    { word: "banana", definition: "quả chuối" },
    { word: "cat", definition: "con mèo" },
    { word: "dog", definition: "con chó" },
  ];
  const [index, setIndex] = useState(0);
  const handlePrev = () => setIndex((index) => Math.max(index - 1, 0));
  const handleNext = () =>
    setIndex((index) => Math.min(index + 1, cards.length - 1));
  return (
    <div id="main">
      <div id="flashcard-container">
        <FlashCard {...cards[index]} />
      </div>
      <div>
        <StatusBar
          current={index + 1}
          total={cards.length}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </div>
  );
} */
/*
import { useState } from "react";

// component con hiển thị
function StatusBar({ handleIncrease, handleDecrease, handleReset }) {
  return (
    <div id="status-bar">
      <button onClick={handleDecrease}>Decrease</button>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
export default function CounterApp() {
  const [count, setCount] = useState(0);
  const handleIncrease = () => setCount(count + 1);
  const handleDecrease = () => setCount(count - 1);
  const handleReset = () => setCount(0);
  return (
    <div>
      <h1>Counter: {count}</h1>
      <StatusBar
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
        handleReset={handleReset}
      />
    </div>
  );
}*/

/*import { useState } from "react";
function FlashCard({ word, definition }) {
  return (
    <div className="flashcard-box">
      <div className="flashcard-word">{word}</div>
      <div className="flashcard-definition">{definition}</div>
    </div>
  );
}
function StatusBar({ current, total, onPrev, onNext }) {
  return (
    <div id="statusBar">
      <button disabled={current === 1} onClick={onPrev}>
        Back
      </button>
      <strong>{current}</strong> <span>{total}</span>
      <button disabled={current === total} onClick={onNext}>
        Next
      </button>
    </div>
  );
}
export default function FlashcardsApp() {
  const cards = [
    { word: "word", definition: "definition" },
    { word: "apple", definition: "quả táo" },
    { word: "banana", definition: "quả chuối" },
    { word: "cat", definition: "con mèo" },
    { word: "dog", definition: "con chó" },
  ];
  const [index, setIndex] = useState(0);
  const handlePrev = () => setIndex((index) => Math.max(index - 1, 0));
  const handleNext = () =>
    setIndex((index) => Math.min(index + 1, cards.length - 1));
  return (
    <div id="main">
      <div id="flashcard-container">
        <FlashCard {...cards[index]} />
      </div>
      <div>
        <StatusBar
          current={index + 1}
          total={cards.length}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </div>
  );
  import { useState } from "react";
function MyButton({ handleCount, count }) {
  return (
    <div>
      <p>Current count :{count}</p>
      <button onClick={handleCount}>Click Me</button>;
    </div>
  );
}
export default function MyApp() {
  const [count, setCount] = useState(0);
  const handleCount = () => setCount(count + 1);
  return (
    <div>
      <p>{count}</p>
      <MyButton handleCount={handleCount} count={count} />
    </div>
  );
}

}*/
import { useState } from "react";
function MyButton({ handleClick, count }) {
  return (
    <>
      <button onClick={handleClick}>Counter: {count}</button>
    </>
  );
}
export default function MyApp() {
  const [count, setCount] = useState(0);
  const handleClick = () => setCount(count + 1);
  return <MyButton handleClick={handleClick} count={count} />;
}
