const express = require("express");
const mongoose = require('mongoose');
const app = express();
const authroute = require("./routes/authroute");
const port = process.env.PORT || 3000;

app.use(express.json());
app.get("/", (req, res) => res.send("hello world"));

app.use("/api/auth", authroute);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/myapp';

mongoose
    .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('MongoDB connected');
        app.listen(port, () => {
            console.log(`server running on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });