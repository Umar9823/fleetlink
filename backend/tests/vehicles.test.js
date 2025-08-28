const request = require('supertest');
const app = require('../src/app');
const { connect, closeDatabase, clearDatabase } = require('./setupTestDB');
const Vehicle = require('../src/models/vehicle');
const Booking = require('../src/models/booking');

beforeAll(async () => await connect());
afterEach(async () => await clearDatabase());
afterAll(async () => await closeDatabase());

describe('Vehicles API', () => {
  test('POST /api/vehicles - create vehicle', async () => {
    const res = await request(app).post('/api/vehicles').send({
      name: 'Truck A',
      capacityKg: 2000,
      tyres: 6
    });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Truck A');
    expect(res.body.capacityKg).toBe(2000);
  });

  test('GET /api/vehicles/available - returns available vehicles excluding conflicts', async () => {
    const v1 = await Vehicle.create({ name: 'V1', capacityKg: 1000, tyres: 4 });
    const v2 = await Vehicle.create({ name: 'V2', capacityKg: 2000, tyres: 6 });

    const now = new Date();
    const startTime = now.toISOString();
   
    const duration = 2 * 60 * 60 * 1000; 
    await Booking.create({
      vehicleId: v2._id,
      fromPincode: '1000',
      toPincode: '1002',
      startTime: now,
      endTime: new Date(now.getTime() + duration),
      customerId: 'cust1'
    });

    const res = await request(app)
      .get('/api/vehicles/available')
      .query({
        capacityRequired: 500,
        fromPincode: '1000',
        toPincode: '1002',
        startTime
      });

    expect(res.status).toBe(200);

    const ids = res.body.map((v) => v.name);
    expect(ids).toContain('V1');
    expect(ids).not.toContain('V2');
  });
});
