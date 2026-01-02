import { useState } from "react";

function Square({ value, onClick }) {
  const squareStyle = {
    width: "49px",
    height: "49px",
    border: "1px solid black",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "-1px",
    marginBottom: "-1px",
    cursor: "pointer",
    fontSize: "24px",
    fontWeight: "bold",
  };

  return (
    <div style={squareStyle} onClick={onClick}>
      {value}
    </div>
  );
}

export default function Board() {
  const boardStyle = {
    display: "flex",
    flexWrap: "wrap",
    width: "150px",
    height: "150px",
    marginBottom: "10px",
  };

  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true); // Luân phiên X và O
  const [lastClicked, setLastClicked] = useState(null);
  const [winner, setWinner] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (squares[index] !== null || winner) return; // Không click vào ô đã có giá trị hoặc đã có người thắng
    const newSquares = squares.slice();
    newSquares[index] = isXNext ? "X" : "O";
    setSquares(newSquares);
    setLastClicked(index);
    setIsXNext(!isXNext);

    const win = calculateWinner(newSquares);
    if (win) setWinner(win);
  };

  const handleBack = () => {
    if (lastClicked === null || winner) return;
    const newSquares = squares.slice();
    newSquares[lastClicked] = null;
    setSquares(newSquares);
    setLastClicked(null);
    setIsXNext(!isXNext); // Quay lại lượt trước
  };

  const handleClear = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setLastClicked(null);
    setWinner(null);
  };

  const isDraw = !winner && squares.every((v) => v !== null);

  return (
    <div>
      <div style={boardStyle}>
        {squares.map((value, index) => (
          <Square key={index} value={value} onClick={() => handleClick(index)} />
        ))}
      </div>
      <div style={{ marginBottom: "10px" }}>
        {winner
          ? `Winner: ${winner}`
          : isDraw
          ? "Draw!"
          : `Next player: ${isXNext ? "X" : "O"}`}
      </div>
      <div>
        <button onClick={handleBack} disabled={lastClicked === null || winner}>
          Back
        </button>
        <button
          onClick={handleClear}
          disabled={squares.every((v) => v === null)}
          style={{ marginLeft: "10px" }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
