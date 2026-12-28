import request from 'supertest';
import app from '../src/app';
import { bookings } from '../src/data/bookings.data';
import { describe, it, expect } from '@jest/globals';
import { Booking } from '../src/models/booking.model';

//Tests for GET /bookings/
describe('GET /bookings', () => {
  it('When GET /bookings is called, it should respond with the list of bookings and the status 200', async () => {
    const response = await request(app).get('/bookings');

    expect(response.body).toEqual(bookings);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for GET /bookings/:id
describe('GET /bookings/:id', () => {
  it('When GET /bookings/:id is called with an existing id, it should respond with the correct booking and the status 200', async () => {
    const booking: Booking = {
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '14:30',
      endTime: '16:30',
    };

    const response = await request(app).get('/bookings/1');

    expect(response.body).toEqual(booking);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /bookings/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const response = await request(app).get('/bookings/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /bookings/:id is called but the corresponding booking is absent, it should respond with an error message and the status 404', async () => {
    const response = await request(app).get('/bookings/999');

    expect(response.body).toEqual({
      error: 'Booking not found',
    });
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for DELETE /bookings/:id
describe('DELETE /bookings/:id', () => {
  it('When DELETE /bookings/:id is called with an existing id, it should remove the corresponding booking and respond with the status 204', async () => {
    const response = await request(app).delete('/bookings/1');

    expect(bookings.find((booking) => booking.id === 1)).toBeUndefined();
    expect(response.status).toBe(204);
  });

  it('When DELETE /bookings/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const originalSize = bookings.length;

    const response = await request(app).delete('/bookings/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When DELETE /bookings/:id is called but the corresponding booking is absent, it should respond with an error message and the status 404', async () => {
    const originalSize = bookings.length;

    const response = await request(app).delete('/bookings/999');

    expect(response.body).toEqual({
      error: 'Booking not found',
    });
    expect(response.status).toBe(404);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for POST /bookings/
describe('POST /bookings/', () => {
  it('When POST /bookings/ is called with a new and valid booking, it should respond with the created booking and the status 201', async () => {
    const createdBooking = {
      roomId: 3,
      userId: 3,
      date: '2026-11-25',
      startTime: '12:30',
      endTime: '15:30',
    };
    const originalSize = bookings.length;

    const response = await request(app).post('/bookings').send(createdBooking);

    expect(response.body).toEqual({
      id: 5,
      roomId: 3,
      userId: 3,
      date: '2026-11-25',
      startTime: '12:30',
      endTime: '15:30',
    });
    expect(bookings.find((booking) => booking.id === 5)).toEqual({
      ...createdBooking,
      id: 5,
    });
    expect(bookings.length).toBe(originalSize + 1);
    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /bookings/ is called with a new but invalid booking, it should respond with an error message and the status 400', async () => {
    const originalSize = bookings.length;

    const response = await request(app).post('/bookings/').send({
      roomId: 1,
      userId: 1,
      date: '202611-30',
      startTime: '99:30',
      endTime: '99:30',
    });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /bookings/ is called a new booking but with a non-existent room, it should respond with an error message and the status 404', async () => {
    const originalSize = bookings.length;

    const response = await request(app).post('/bookings/').send({
      roomId: 999,
      userId: 1,
      date: '2026-11-30',
      startTime: '14:30',
      endTime: '16:30',
    });

    expect(response.body).toEqual({
      error: 'Room not found',
    });
    expect(response.status).toBe(404);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /bookings/ is called with a new booking but with a non-existent user, it should respond with an error message and the status 404', async () => {
    const originalSize = bookings.length;

    const response = await request(app).post('/bookings/').send({
      roomId: 1,
      userId: 999,
      date: '2026-11-30',
      startTime: '14:30',
      endTime: '16:30',
    });

    expect(response.body).toEqual({
      error: 'User not found',
    });
    expect(response.status).toBe(404);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /bookings/ is called with a new booking but where the room is already booked, it should respond with an error message and the status 409', async () => {
    const originalSize = bookings.length;

    const response = await request(app).post('/bookings/').send({
      roomId: 2,
      userId: 2,
      date: '2026-11-25',
      startTime: '14:30',
      endTime: '16:30',
    });

    expect(response.body).toEqual({
      error: 'The room is already booked',
    });
    expect(response.status).toBe(409);
    expect(bookings.length).toBe(originalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for PUT /bookings/:id
describe('PUT /bookings/:id', () => {
  it('When PUT /bookings/:id is called with a valid BookingDTO, it should respond with the updated booking and the status 200', async () => {
    const updatedBooking = {
      id: 4,
      roomId: 3,
      userId: 3,
      date: '2026-11-20',
      startTime: '15:30',
      endTime: '17:30',
    };

    const response = await request(app).put('/bookings/4').send({
      id: 4,
      roomId: 999,
      userId: 999,
      date: '2026-11-20',
      startTime: '15:30',
      endTime: '17:30',
    });

    expect(response.body).toEqual(updatedBooking);
    expect(bookings.find((booking) => booking.id === 4)).toEqual(
      updatedBooking,
    );
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /bookings/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    //Allows to verify that the array has not changed if an update fails
    const originalBookings = bookings.map((booking) => ({ ...booking }));

    const response = await request(app).put('/bookings/e').send({
      id: 2,
      roomId: 2,
      userId: 2,
      date: '2026-11-27',
      startTime: '13:30',
      endTime: '15:30',
    });

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(bookings).toEqual(originalBookings);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /bookings/:id is called with a mismatch between body id and the path id, it should respond with an error message and the status 400', async () => {
    //Allows to verify that the array has not changed if an update fails
    const originalBookings = bookings.map((booking) => ({ ...booking }));

    const response = await request(app).put('/bookings/2').send({
      id: 1,
      roomId: 2,
      userId: 2,
      date: '2026-11-27',
      startTime: '13:30',
      endTime: '15:30',
    });

    expect(response.body).toEqual({
      error: 'Body/path id mismatch',
    });
    expect(bookings).toEqual(originalBookings);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /bookings/:id is called with an invalid BookingDTO, it should respond with an error message and the status 400', async () => {
    //Allows to verify that the array has not changed if an update fails
    const originalBookings = bookings.map((booking) => ({ ...booking }));

    const response = await request(app).put('/bookings/1').send({
      id: 1,
      roomId: 1,
      userIde: 1,
      date: '202611-30',
      startTi: '65:30',
      endTime: '98:30',
    });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(bookings).toEqual(originalBookings);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /bookings/:id is called with a non-existent booking, it should respond with an error message and the status 404', async () => {
    //Allows to verify that the array has not changed if an update fails
    const originalBookings = bookings.map((booking) => ({ ...booking }));

    const response = await request(app).put('/bookings/999').send({
      id: 999,
      roomId: 1,
      userId: 1,
      date: '2026-11-30',
      startTime: '14:30',
      endTime: '16:30',
    });

    expect(response.body).toEqual({
      error: 'Booking not found',
    });
    expect(bookings).toEqual(originalBookings);
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /bookings/:id is called with a booking that overlaps with another booking, it should respond with an error message and the status 409', async () => {
    //Allows to verify that the array has not changed if an update fails
    const originalBookings = bookings.map((booking) => ({ ...booking }));

    const response = await request(app).put('/bookings/4').send({
      id: 4,
      roomId: 2,
      userId: 1,
      date: '2026-11-20',
      startTime: '13:30',
      endTime: '15:30',
    });

    expect(response.body).toEqual({
      error: 'The room is already booked',
    });
    expect(bookings).toEqual(originalBookings);
    expect(response.status).toBe(409);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});
