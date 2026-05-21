const cors = require('cors');
const express = require('express');
const app = express();

app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.use(express.json());

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


app.get('/', (req, res) => {

})

app.get('/new', (req, res) => {

})

app.listen(3000, (error) => {
  console.log('The server is running')
  if (error) {
    throw error;
  }
})