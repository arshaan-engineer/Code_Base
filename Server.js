require("dotenv").config();
const express = require('express');

const app = express()

const port = process.env.PORT || 3000

app.get("/", (req, res) => {
  res.send("Hello World from Express!");
  console.log("Get You Bro :- ")
});

app.get('/home', (req, res) => {
  res.send("Welcome to Home Page");
  console.log("Redirect From Home Page");
})


app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

  
