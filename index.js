const express = require('express');
const app = express ();
const PORT = 3000;

app.get('/', (req,res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

const users = [
    {id: 1, name:"Alice"},
    {id: 2, name: "Bob"},
    {id: 3, name: "Charlie"}
];

app.get('/users', (req,res) => {
    res.json(users);
});