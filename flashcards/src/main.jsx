import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import FlashcardsApp from "./test.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FlashcardsApp />
  </StrictMode>
);
