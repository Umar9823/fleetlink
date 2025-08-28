const request = require("supertest");
const app = require("../src/app");
const { connect, closeDatabase, clearDatabase } = require("./setupTestDB");
const Vehicle = require("../src/models/vehicle");
const Booking = require("../src/models/booking");

beforeAll(async () => await connect());
afterEach(async () => await clearDatabase());
afterAll(async () => await closeDatabase());

describe("Bookings API", () => {
  test("POST /api/bookings - create booking successfully", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck B",
      capacityKg: 1500,
      tyres: 6,
    });

    const start = new Date();
    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id.toString(),
      fromPincode: "1000",
      toPincode: "1001",
      startTime: start.toISOString(),
      customerId: "cust-123",
    });

    expect(res.status).toBe(201);
    expect(res.body.vehicleId).toBe(vehicle._id.toString());

    const bookings = await Booking.find({});
    expect(bookings.length).toBe(1);
  });

  test("POST /api/bookings - conflict returns 409", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck C",
      capacityKg: 1500,
      tyres: 6,
    });

    const start = new Date();
    const duration = 1 * 60 * 60 * 1000; 
    await Booking.create({
      vehicleId: vehicle._id,
      fromPincode: "1000",
      toPincode: "1001",
      startTime: start,
      endTime: new Date(start.getTime() + duration),
      customerId: "cust-1",
    });

    const res = await request(app).post("/api/bookings").send({
      vehicleId: vehicle._id.toString(),
      fromPincode: "1000",
      toPincode: "1001",
      startTime: start.toISOString(),
      customerId: "cust-2",
    });

    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/already booked/i);
  });

  test("DELETE /api/bookings/:id - cancels booking", async () => {
    const vehicle = await Vehicle.create({
      name: "Truck D",
      capacityKg: 2000,
      tyres: 6,
    });

    const start = new Date();
    const booking = await Booking.create({
      vehicleId: vehicle._id,
      fromPincode: "2000",
      toPincode: "2005",
      startTime: start,
      endTime: new Date(start.getTime() + 2 * 60 * 60 * 1000),
      customerId: "cust-xyz",
    });

    const res = await request(app).delete(`/api/bookings/${booking._id}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toMatch(/cancelled successfully/i);

    const check = await Booking.findById(booking._id);
    expect(check).toBeNull();
  });

  test("DELETE /api/bookings/:id - returns 404 if not found", async () => {
    const fakeId = "64c9f9f0c8c7e2a3b4567890";
    const res = await request(app).delete(`/api/bookings/${fakeId}`);
    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/not found/i);
  });
});
