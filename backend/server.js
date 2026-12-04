const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const Database = require("better-sqlite3");
const fs = require("fs");

const cors = require("cors");
require("dotenv").config();

const port = 7000;

// const users = require("./MOCK_DATA.json");

const db = new Database(path.join(__dirname, "users.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL
    )
`);

const app = express();
app.use(
  cors({
    origin: "http://localhost:7000",
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/about", (req, res) => {
  console.log("about page");
  res.send("welcome to about page");
});
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/signup", (req, res) => {
  const filePath = path.resolve(__dirname, "../frontend/signup.html");

  console.log("Signup route accessed");
  console.log("Looking for file:", filePath);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send("signup.html file not found at: " + filePath);
  }

  res.sendFile(filePath);
});

app.post("/signup", async (req, res) => {
  console.log("Signup request received");

  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Please enter all fields",
    });
  }

  try {
    // Check whether email already exists
    const existingUser = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(email);

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash password
    // const hashedPassword = await bcrypt.hash(password, 10);

    // Store user in SQLite
    const stmt = db.prepare(`
            INSERT INTO users (username, email, password_hash)
            VALUES (?, ?, ?)
        `);

    stmt.run(username, email, password);

    res.status(201).json({
      message: "User created successfully",
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      message: "Signup failed",
    });
  }
});

app.post("/url", async (req, res) => {
  const url = req.body.url;

  console.log("Received URL:", url);

  res.json({
    url: url,
    success: true,
    pageAnalysed: 1,
    numberoffindings: 5,
    highRiskFindings: 2,

    lowRiskFindings: 1,
    suggestions: [
      "Ensure the website uses HTTPS.",
      "Check for mixed content issues.",
    ],
  });
});

app.post("/login", (req, res) => {
  console.log("Login request received");
  // const { username, email, password } = req.body;
  // if ((username) || not(email) || not(password)) {
  //   res.json({
  //     status: 400,
  //     error: "Missing required fields",
  //     message: "Please enter username,email and passward ",
  //   });
  // }
  // if(username in )
  const username = req.body.username;
  const User = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username);
  const useremail = db
    .prepare("select id from users where username=?")
    .get(email);
  const userpass = db
    .prepare("select id from users where username=?")
    .get(password);

  if (User || useremail || userpass) {
    if (userpass == password) {
      const filePath = path.resolve(__dirname, "../frontend/index.html");

      console.log("index route accessed");
      console.log("Looking for file:", filePath);

      if (!fs.existsSync(filePath)) {
        return res
          .status(404)
          .send("index.html file not found at: " + filePath);
      }

      res.sendFile(filePath);
    }
  }
  console.log("username", username);
  console.log("Email:", email);
  console.log("Password:", password);
});
app.get("/login", (req, res) => {
  console.log("login page");
  res.send("login page");
});

app.listen(port, () => {
  console.log(`App is listening through port ${port}`);
});
