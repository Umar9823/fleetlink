const mongoose = require('mongoose');
const Vehicle = require('../models/vehicle');
const Booking = require('../models/booking');
const { estimatedRideDurationHours } = require('../utils/duration');

async function createBooking(req, res, next) {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId } = req.body;
    if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
      return res.status(400).json({ message: 'vehicleId, fromPincode, toPincode, startTime and customerId are required' });
    }

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    const start = new Date(startTime);
    if (isNaN(start.getTime())) {
      return res.status(400).json({ message: 'startTime must be a valid ISO date string' });
    }

    const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
    const durationInHours = durationHours === 0 ? 1 : durationHours;
    const end = new Date(start.getTime() + durationInHours * 60 * 60 * 1000);


    const existingConflict = await Booking.exists({
      vehicleId: vehicle._id,
      startTime: { $lt: end },
      endTime: { $gt: start }
    });

    if (existingConflict) {
      return res.status(409).json({ message: 'Vehicle already booked for overlapping time slot' });
    }

    const booking = await Booking.create({
      vehicleId: vehicle._id,
      fromPincode,
      toPincode,
      startTime: start,
      endTime: end,
      customerId
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
}

async function deleteBooking(req, res, next) {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await Booking.deleteOne({ _id: id });
    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    next(err);
  }
}


async function getAllBookings(req, res, next) {
  try {
    const bookings = await Booking.find()
      .populate('vehicleId')
      .populate('customerId')
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
}


async function getBookingById(req, res, next) {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id)
      .populate("vehicleId")
      .populate("customerId");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, deleteBooking, getAllBookings, getBookingById };
