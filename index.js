import bodyParser from "body-parser";
import express from "express";
import fs from "fs";

let notes = [];

// Load notes from JSON file
try {
  const data = fs.readFileSync("notes.json", "utf8");
  notes = JSON.parse(data);
} catch (error) {
  console.log("Could not read the file:", error);
}

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home page - list notes
app.get("/", (req, res) => {
  res.render("index", { notes });
});

// Add note form
app.get("/add", (req, res) => {
  res.render("add");
});

// Add note - form POST
app.post("/add", (req, res) => {
  const { title, content } = req.body;
  notes.push({ title, content });

  fs.writeFile("notes.json", JSON.stringify(notes, null, 2), (err) => {
    if (err) {
      console.error("Failed to save notes:", err);
    }
    res.redirect("/");
  });
});

// Delete note - POST
app.post("/delete", (req, res) => {
  const indexToDelete = parseInt(req.body.index);

  if (!isNaN(indexToDelete)) {
    notes.splice(indexToDelete, 1);

    fs.writeFile("notes.json", JSON.stringify(notes, null, 2), (err) => {
      if (err) {
        console.error("Failed to delete note:", err);
      }
      res.redirect("/");
    });
  } else {
    res.redirect("/");
  }
});

app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
