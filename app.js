// app.js — Non-shared .env (not committed)
// Loads secrets from a local .env file using dotenv. Fails if missing.

require("dotenv").config(); // looks for .env in current directory

const http = require("http");
const fs = require("fs");

const API_KEY = process.env.API_KEY;
const MODE = process.env.MODE || "not set";

if (!API_KEY) {
  console.error("Missing API_KEY in environment (.env not provided).");
  process.exit(1);
}

const hostname = "127.0.0.1";
const port = 3000;
const filenames = fs.readdirSync("./");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");

  let body = "Loaded secrets from environment (via dotenv)\n";
  body += `API_KEY=${API_KEY}\nMODE=${MODE}\n\nFiles in cwd:\n`;
  for (const file of filenames) body += file + "\n";
  res.end(body);
});

server.listen(port, hostname, () => {
  console.log(`Dotenv app running at http://${hostname}:${port}/`);
});
