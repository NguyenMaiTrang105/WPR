"use strict";
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const movieFilePath = path.join(__dirname, "movie.json");
app.get("/", (req, res) => {
  res.send("Server is running");
});
app.post("/post", async (req, res) => {
  try {
    const { movie, song, year, rating } = req.body;
    if (!movie || !song || !year || !rating) {
      return res.status(400).send("Missing required parameters");
    }
    try {
      await fs.readFile(movieFilePath);
    } catch {
      return res.status(404).send("File does not exist");
    }
    let movies;
    try {
      const data = await fs.readFile(movieFilePath, "utf8");
      movies = JSON.parse(data);
    } catch {
      return res.status(500).send("Something went wrong ");
    }
    if (movies[movie]) {
      movies[movie][release - year] = year;
      movies[movie][featured - song] = song;
      movies[movie][rotten - tomatoes] = rating;
      await fs.writeFile(movieFilePath, JSON.stringify(movies, null, 2));
      return res.send("Update movie successfully");
    } else {
      movies[movie] = {
        "release-year": year,
        "featured-song": song,
        "rotten-tomatoes": rating,
      };
      await fs.writeFile(movieFilePath, JSON.stringify(movies, null, 2));
      return res.send("Added information successfully");
    }
  } catch {
    return res.status(500).send("Something went wrong on server");
  }
});

const userFilePath = path.join(__dirname, "users.json");
app.post("/register", async (req, res) => {
  let { username, password, repass } = req.body;
  username = username ? username.trim() : "";
  if (!username || !password) {
    return res.send("Please fill in all blank");
  }
  if (repass !== password) {
    return res.send("Password do not match");
  }
  // check file co ton tai ko
  try {
    await fs.access(userFilePath);
  } catch {
    return res.status(404).send("File does not exist");
  }
  // doc file file
  let users = {};
  try {
    const data = await fs.readFile(userFilePath, "utf8");
    users = JSON.parse(data);
  } catch {
    users = {};
  }
  if (users[username]) {
    return res.send("Username already exists");
  }
  users[username] = {
    password: password,
  };
  try {
    await fs.writeFile(userFilePath, JSON.stringify(users, null, 2));
    return res.send("User registered successfully");
  } catch (err) {
    console.log(err);
    return res.status(500).send("Error writting file");
  }
});

app.listen(3000, () => {
  console.log(`✅ Server running on http://localhost:3000`);
});
