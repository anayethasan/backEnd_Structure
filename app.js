const express = require('express');
const cors = require('cors');
const userRoute = require('./routes/user.route');
require('./config/db');

const app = express();

app.use(cors());
app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use("/api/users", userRoute);

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/./views/index.html');
});

//routes error
app.use((req, res, next) => {
    res.status(404).send(`<h1>Page not found</h1>`);
});

//servar error handeling
app.use((req, res, next) => {
    res.status(501).json({
        massage: "Servar is not found please check your connction",
    });
});

module.exports = app;