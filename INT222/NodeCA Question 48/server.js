// Question18: Develope a multiple-route express.js applicationusing express router and link the routes to fronted buttons.
const express = require("express");
const path = require("path");
const app = express();
app.use(express.static("public"));
app.get("/home", (req, res) => {
    res.send("Welcome to HOME route!");
});
app.get("/about", (req, res) => {
    res.send("Welcome to ABOUT route!");
});
app.get("/contact", (req, res) => {
    res.send("Contact route called!");
});
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
