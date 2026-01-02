import { useState } from "react";
function AnimalStatus({ hunger, happiness, energy }) {
  return (
    <div>
      <p>Hunger: {hunger}</p>
      <p>Happiness: {happiness}</p>
      <p>Energy: {energy}</p>
    </div>
  );
}
function ControlBar({ onFed, onPlay, onSleep }) {
  return (
    <div>
      <button onClick={onFed}>Feed me 🍗</button>
      <button onClick={onPlay}>Play 🎾</button>
      <button onClick={onSleep}>Sleep 😴</button>
    </div>
  );
}

export default function AnimalApp() {
  const [hunger, setHunger] = useState(5);
  const [happy, setHappy] = useState(5);
  const [energy, setEnergy] = useState(5);

  const handleFed = () => setHunger(Math.max(hunger - 1, 0)); // ăn → đói giảm
  const handlePlay = () => setHappy(happy + 1);
  const handleSleep = () => setEnergy(energy + 1);

  return (
    <div>
      <h1>🐶 My Cute Pet</h1>
      <AnimalStatus hunger={hunger} happiness={happy} energy={energy} />
      <ControlBar onFed={handleFed} onPlay={handlePlay} onSleep={handleSleep} />
    </div>
  );
}
