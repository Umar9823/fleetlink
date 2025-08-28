const Vehicle = require('../models/vehicle');
const Booking = require('../models/booking');
const { estimatedRideDurationHours } = require('../utils/duration');
const mongoose = require('mongoose');


async function addVehicle(req, res, next) {
  try {
    const { name, capacityKg, tyres } = req.body;
    if (!name || capacityKg == null || tyres == null) {
      return res.status(400).json({ message: 'name, capacityKg and tyres are required' });
    }
    if (typeof capacityKg !== 'number' || typeof tyres !== 'number') {
      return res.status(400).json({ message: 'capacityKg and tyres must be numbers' });
    }

    const vehicle = new Vehicle({ name, capacityKg, tyres });
    await vehicle.save();
    res.status(201).json(vehicle);
  } catch (err) {
    next(err);
  }
}

async function getAvailableVehicles(req, res, next) {
  try {
    const { capacity, fromPincode, toPincode, startTime } = req.query;

    if (!capacity || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({
        message: "capacity, fromPincode, toPincode, and startTime are required",
      });
    }

    const capacityNum = Number(capacity);
    if (Number.isNaN(capacityNum)) {
      return res.status(400).json({ message: "capacity must be a valid number" });
    }

    const start = new Date(startTime);
    if (isNaN(start.getTime())) {
      return res.status(400).json({ message: "startTime must be a valid ISO date string" });
    }

    const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
    const durationInHours = durationHours > 0 ? durationHours : 1;
    const end = new Date(start.getTime() + durationInHours * 60 * 60 * 1000);

  
    const vehicles = await Vehicle.find({ capacityKg: { $gte: capacityNum } });

    const available = [];
    for (const v of vehicles) {
      const hasBooking = await Booking.exists({ vehicleId: v._id });
      if (hasBooking) {
        continue;
      }

      const conflict = await Booking.exists({
        vehicleId: v._id,
        startTime: { $lt: end },
        endTime: { $gt: start },
      });

      if (!conflict) {
        available.push({
          _id: v._id,
          name: v.name,
          capacityKg: v.capacityKg,
          tyres: v.tyres,
          estimatedDuration: durationInHours,
        });
      }
    }

    return res.json(available);
  } catch (err) {
    next(err);
  }
}


async function getVehicles(req, res, next) {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    next(err);
  }
}



module.exports = { addVehicle, getAvailableVehicles, getVehicles };
