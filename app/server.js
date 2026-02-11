const express = require('express');
const app = express();
const port = 8000;

app.get('/' , (req, res) => {
    res.send('Welcome to the homework73!');
});

app.get('/:id', (req, res) => {
    res.send(req.params.id);
});

app.listen(port, () => {
    console.log('Server started on: ' + `http://localhost:${port}`);
});