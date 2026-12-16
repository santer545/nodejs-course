const express = require("express");

const bodyParser = require("body-parser");

const app = express();

const feedRotes = require("./routes/feed");

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use("/feed", feedRotes);

app.listen(8080);
