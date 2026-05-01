const express = require("express");
const app = express();

const PORT = 3000;


app.use(express.json());


app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);
    next();
});


let users = [];


const responseFormat = (message) => {
    return {
        message,
        time: new Date().toLocaleString()
    };
};


app.get("/", (req, res) => {
    res.json(responseFormat("Server Running"));
});


// Get
app.get("/users", (req, res) => {
    res.json({
        ...responseFormat("Users fetched successfully"),
        data: users
    });
});

// post
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.json(responseFormat("Name and Email required"));
    }

    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.json(responseFormat("Email already exists"));
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.json({
        ...responseFormat("User added successfully"),
        data: newUser
    });
});

// Delete
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.json(responseFormat("User not found"));
    }

    users.splice(index, 1);

    res.json(responseFormat("User deleted successfully"));
});

// get
app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.json(responseFormat("User not found"));
    }

    res.json({
        ...responseFormat("User fetched successfully"),
        data: user
    });
});


app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json(responseFormat("All fields required"));
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json(responseFormat("Login Success"));
    }

    res.json(responseFormat("Invalid Credentials"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});