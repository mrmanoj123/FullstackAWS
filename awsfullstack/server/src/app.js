const express = require("express");
const cors = require("cors");

const app = express();
const routesR = require('./Routes/employeeroutes')
app.use(cors());
app.use(express.json())

app.get("/api/hello", (req, res) => {
    res.send("Hello from AWS Fullstack Backend!");
});

app.use('/api/all', routesR)



module.exports = app;