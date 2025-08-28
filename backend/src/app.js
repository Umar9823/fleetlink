const express = require('express');
const cors = require('cors');
const vehiclesRouter = require('./routes/vehicles');
const bookingsRouter = require('./routes/bookings');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, message: 'FleetLink API' }));

app.use('/api/vehicles', vehiclesRouter);
app.use('/api/bookings', bookingsRouter);


app.use((err, req, res, next) => {
  console.error(err);
  if (!res.headersSent) {
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
  }
});

module.exports = app;
