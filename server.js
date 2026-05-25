// const cors = require('cors');
const express = require('express');
const path = require("node:path");


const indexRouter = require('./indexRouter')
const app = express();
const PORT = 8080;

// app.use(cors({
//   origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
// }))

// app.use(express.json());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter);


app.listen(PORT, (error) => {
  console.log('The server is running')
  if (error) {
    throw error;
  }
})