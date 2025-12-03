require('./modules/sensor/sensor.mqtt');
 
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Simple route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

module.exports = app;
