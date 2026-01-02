"use strict";

const express = require("express");
const app = express();
const PORT = 8000;

app.use(express.static("public"));

// Sử dụng object để quản lý jokes - cách tốt hơn
let categories = ["funnyJoke", "lameJoke"];
let funnyJoke = [
  {
    joke: "Why did the student eat his homework?",
    response: "Because the teacher told him it was a piece of cake!",
  },
  {
    joke: "What kind of tree fits in your hand?",
    response: "A palm tree",
  },
  {
    joke: "Why don't scientists trust atoms?",
    response: "Because they make up everything",
  },
  {
    joke: "What did the left eye say to the right eye?",
    response: "Between you and me, something smells.",
  },
];
let lameJoke = [
  {
    joke: "Which bear is the most condescending?",
    response: "Pan-DUH",
  },
  {
    joke: "What would the Terminator be called in his retirement?",
    response: "The Exterminator",
  },
  {
    joke: "Why did it get so hot in the baseball stadium after the game?",
    response: "All of the fans left.",
  },
];

// Endpoint 1: /jokebook/categories - Trả về danh sách categories dạng plain text
app.get("/jokebook/categories", (req, res) => {
  let responseText = "";

  categories.forEach((category) => {
    responseText += `a possible category is ${category}\n`;
  });

  res.json(responseText);
});

// Endpoint 2: /jokebook/joke/:category - Trả về joke ngẫu nhiên từ category
app.get("/jokebook/joke/:category", (req, res) => {
  const category = req.params.category;

  // Kiểm tra category có hợp lệ không
  if (!categories.includes(category)) {
    return res
      .status(404)
      .json({ error: `no category listed for ${category}` });
  }

  // Lấy mảng jokes tương ứng với category
  let selectedJoke;
  if (category === "funnyJoke") {
    selectedJoke = funnyJoke;
  } else if (category === "lameJoke") {
    selectedJoke = lameJoke;
  }
  // Chọn ngẫu nhiên một joke từ mảng
  const randomIndex = Math.floor(Math.random() * selectedJoke.length);
  const randomJoke = selectedJoke[randomIndex];

  res.json(randomJoke);
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Jokebook server đang chạy tại http://localhost:${PORT}`);
});
