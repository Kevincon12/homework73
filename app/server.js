const express = require('express');
const app = express();
const port = 8000;

const Vigenere = require('caesar-salad').Vigenere;

const password = 'password';

app.get('/', (req, res) => {
    res.send('Welcome to the homework73!');
});

app.get('/encode/:id', (req, res) => {
    const cipher = Vigenere.Cipher(password);
    const savedCipher = cipher.crypt(req.params.id);
    res.send(savedCipher);
});

app.get('/decode/:id', (req, res) => {
    const decipher = Vigenere.Decipher(password);
    const savedDecipher = decipher.crypt(req.params.id);
    res.send(savedDecipher);
});

app.listen(port, () => {
    console.log('Server started on: ' + `http://localhost:${port}`);
});
