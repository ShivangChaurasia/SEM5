const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse from data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve the HTML form

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'form.html'));
});

//POST route to handle submitted

dataapp.post('/submit', (req, res) => {
    const {name, age} = req.body;
    res.send(`Name: ${name}, Age: ${age}`);
});

// Start the server
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});