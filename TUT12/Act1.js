const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const dict = {
  pretty: "xinh đẹp",
  car: "xe hơi",
  study: "học tập",
  life: "cuộc sống",
  enormous: "to lớn",
  computer: "máy tính",
};
app.get("/wordcount", (req, res) => {
  const wordcount = Object.keys(dict).length();
  res.json({ wordcount });
});
app.get("/getword/:index", (req, res) => {
  const index = req.params.index;
  res.json({ index: parseInt(1), word: dict[index], def: meanings[index] });
});
app.listen(3000, () => console.log("Server running on port 3000"));
