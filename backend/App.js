const express = require('express');
const server = express();
require('./db/Connection.js');
const PORT = 1234;

const Booking = require('./Models/Booking.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your_jwt_secret_key'; // It's better to use an environment variable for this
const cors = require('cors');
server.use(cors());
server.use(express.json());

server.get('/', (req, res) => {
  res.send('hellow santosh');
});

const cardData = require('./CardApi.js');

server.get('/getproduct', (req, res) => {
  try {
    res.json(cardData);
  } catch (error) {
    res.json(error);
  }
});

server.get('/getproduct/:id', (req, res) => {
  try {
    const product = cardData.find(p => p.id === req.params.id);
    res.json(product);
  } catch (error) {
    res.json(error);
  }
});

server.post('/book', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    const savedBooking = await booking.save();
    res.json(savedBooking);
  } catch (error) {
    res.json(error);
  }
});

server.get('/getbookings', async (req, res) => {
  try {
    const bookings = await Booking.find({});
    res.json(bookings);
  } catch (error) {
    res.json(error);
  }
});

server.listen(PORT, () => {
  console.log('server is running on port 1234');
});
