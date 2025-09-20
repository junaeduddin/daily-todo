
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello Express.js!');
});

app.get('/about', (req, res) => {
    res.send('Hello Express.js abourt!');
});


app.listen(5000, () => {
    console.log(`Server is running on port 5000`);
});