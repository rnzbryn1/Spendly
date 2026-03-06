const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Spendly API is running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});