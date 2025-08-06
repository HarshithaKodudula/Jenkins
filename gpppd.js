const express = require('express');
const app = express();
const port = 3000;  

app.use(express.json());

let users = [
    { id: 0, name: 'John Doe', email: 'john@gmail.com' },
    { id: 1, name: 'Jane Smith', email: 'jane@gmail .com' },
    { id: 2, name: 'Alice Johnson', email:'alice@gmail.com '}];

app.get('/user/:id', (req, res) => {
    const user= users[req.params.id];
    if (user) {
        res.send(user);
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).send({ message: 'Name and email are required' });
    }  
    const newUser = { id: users.length, name, email };
    users.push(newUser);   
    res.status(201).send({ message: 'User created successfully', user: newUser });
});

app.put('/user/:id', (req, res) => {
    const user = users[req.params.id];
    if (user) {
        const { name, email } = req.body;
        if (name) user.name = name;
        if (email) user.email = email;
        res.send({ message: 'User updated successfully', user });
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});

app.patch('/user/:id', (req, res) => {
    const user = users[req.params.id];
    if (user) {
        const { name, email } = req.body;
        if (name) user.name = name;
        if (email) user.email = email;
        res.send({ message: 'User updated successfully', user });
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});

app.delete('/user/:id', (req, res) => {
    const user = users[req.params.id]; 
    if (user) {
        users = users.filter((u, index) => index !== parseInt(req.params.id));
        res.send({ message: 'User deleted successfully' });
    } else {
        res.status(404).send({ message: 'User not found' });
    }  
});

app.listen(port,() => {
    console.log(`Example app listening at http://localhost:${port}`);});