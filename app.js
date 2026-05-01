const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');

});
let users = [
    { id: 1, name: 'Vikas', email: 'i@gmail.com'},
        {id :2, name: 'John', email: 'j@gmail.com'}
];

const basicAuth = (req, res, next) => {
    const{password} = req.headers;
    if(password === 'admin123') {
        neext()
    }else{
        res.status(401).send('Unauthorized');
    }
};

app.get('/users', basicAuth, (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email : req.body.email
    };
    users.push(newUser);
    res.status(201).json(newUser);
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});