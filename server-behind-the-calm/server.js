const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 6012;

app.use(express.static("public"));

const BASE_DIR = path.join(__dirname, "images");

app.get("/image", (req, res) => {
  let file = req.query.file || "";

  try {
    file = decodeURIComponent(file);
  } catch {
    return res.status(400).send("Bad encoding");
  }

  file = file.replace(/\\/g, "/");
  file = file.split("../").join("");

  const resolved = path.join(BASE_DIR, file);

  fs.readFile(resolved, (err, data) => {
    if (err) return res.status(404).send("Not found");

    if (resolved.endsWith(".txt")) res.setHeader("Content-Type","text/plain");
    else res.setHeader("Content-Type","image/png");

    res.send(data);
  });
});

app.listen(PORT, () => {
  console.log(`Behind The Calm running at http://localhost:${PORT}`);
});
