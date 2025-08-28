const express = require("express");
const {
  createBooking,
  deleteBooking,
  getAllBookings,
  getBookingById,
} = require("../controllers/bookings");

const router = express.Router();

router.post("/", createBooking);
router.get("/", getAllBookings);  
router.get("/:id", getBookingById);
router.delete("/:id", deleteBooking);

module.exports = router;
