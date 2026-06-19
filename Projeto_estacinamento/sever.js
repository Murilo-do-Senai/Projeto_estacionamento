require('dotenv').config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


const Porta = process.env.Porta || 5000;

app.listen(Porta, () => {
    console.log(`http://localhost:${Porta}`)
});