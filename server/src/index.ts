import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Server Running</h1>");
});

app.listen(3001, () => {
    console.log("Server Running.");
});