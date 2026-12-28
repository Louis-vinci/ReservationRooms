import request from 'supertest';
import app from '../src/app';
import { describe, it, expect } from '@jest/globals';
import { users } from '../src/data/users.data';
import { NewUserDTO, User } from '../src/models/user.model';
import { Booking } from '../src/models/booking.model';

//Tests for GET /users
describe('GET /users', () => {
  it('When GET /users is called, it should respond with the list of users and the status 200', async () => {
    const response = await request(app).get('/users');

    expect(response.body).toEqual(users);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for POST /users
describe('POST /users', () => {
  it('When POST /users is called with a new and correct user, it should respond with the created user and the status 201', async () => {
    const userToBeCreated: NewUserDTO = {
      name: 'User That Want To Be Created',
      email: 'user.thatwanttobecreated@email.mail',
    };
    const usersOriginalSize = users.length;

    const response = await request(app).post('/users').send(userToBeCreated);

    expect(response.body).toEqual({ ...userToBeCreated, id: 4 });
    expect(users.find((user) => user.id === 4)).toEqual({
      ...userToBeCreated,
      id: 4,
    });
    expect(users.length).toBe(usersOriginalSize + 1);
    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /users is called with an user with missing field(s), it should respond with an error message and the status 400', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app)
      .post('/users')
      .send({ name: 'User With Missing Field (email)' });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /users is called with an user with an invalid email, it should respond with an error message and the status 400', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app)
      .post('/users')
      .send({ name: 'User With Invalid Field (email)', email: 0 });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /users is called with an user with an existing email, it should respond with an error message and the status 400', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app).post('/users').send({
      name: 'User With an email already in table users',
      email: 'doe@email.com',
    });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for GET /users/:id
describe('GET /users/:id', () => {
  it('When GET /users/:id is called with an existing id, it should respond with the correct user and the status 200', async () => {
    const user: User = { id: 1, name: 'Doe', email: 'doe@email.com' };

    const response = await request(app).get('/users/1');

    expect(response.body).toEqual(user);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /users/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const response = await request(app).get('/users/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /users/:id is called but the corresponding user is absent, it should respond with an error message and the status 404', async () => {
    const response = await request(app).get('/users/999');

    expect(response.body).toEqual({
      error: 'User not found',
    });
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for DELETE /users/:id
describe('DELETE /users/:id', () => {
  it('When DELETE /users/:id is called with an existing id, it should remove the corresponding user and respond with the status 204', async () => {
    const usersOriginalSize = users.length;
    const response = await request(app).delete('/users/4');

    expect(users.find((user) => user.id === 4)).toBeUndefined();
    expect(users.length).toBe(usersOriginalSize - 1);
    expect(response.status).toBe(204);
  });

  it('When DELETE /users/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app).delete('/users/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When DELETE /users/:id is called but the corresponding user is absent, it should respond with an error message and the status 404', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app).delete('/users/404');

    expect(response.body).toEqual({
      error: 'User not found',
    });
    expect(response.status).toBe(404);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When DELETE /users/:id is called with an existing id that still has a booking or more, it should respond with an error message and the status 409', async () => {
    const usersOriginalSize = users.length;

    const response = await request(app).delete('/users/1');

    expect(response.body).toEqual({
      error: 'User still has at least one booking',
    });
    expect(response.status).toBe(409);
    expect(users.length).toBe(usersOriginalSize);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for PUT /users/:id
describe('PUT /users/:id', () => {
  it('When PUT /users/:id is called with a valid UserDTO, it should respond with the updated user and the status 200', async () => {
    const updatedUser = {
      id: 1,
      name: 'Updated Name',
      email: 'updated.mail@email.mail',
    };

    const response = await request(app).put('/users/1').send({
      id: 1,
      name: 'Updated Name',
      email: 'updated.mail@email.mail',
    });

    expect(response.body).toEqual(updatedUser);
    expect(users.find((user) => user.id === 1)).toEqual(updatedUser);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /users/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const originalUsers = users.map((user) => ({ ...user }));

    const response = await request(app).put('/users/e').send({
      id: 'e',
      name: 'Wrongly Updated Name',
      email: 'wrongly.updated@email.mail',
    });

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(users).toEqual(originalUsers);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /users/:id is called with a mismatch between body id and the path id, it should respond with an error message and the status 400', async () => {
    const originalUsers = users.map((user) => ({ ...user }));

    const response = await request(app).put('/users/2').send({
      id: 3,
      name: 'Wrongly Updated Name',
      email: 'wrongly.updated@email.mail',
    });

    expect(response.body).toEqual({
      error: 'Body/path id mismatch',
    });
    expect(users).toEqual(originalUsers);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /users/:id is called with an invalid UserDTO, it should respond with an error message and the status 400', async () => {
    const originalUsers = users.map((user) => ({ ...user }));

    const response = await request(app).put('/users/1').send({
      id: 1,
      name: 'Wrongly Updated Name',
    });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(users).toEqual(originalUsers);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /users/:id is called with a valid UserDTO, but for a non-existing user, it should respond with an error message and the status 404', async () => {
    const originalUsers = users.map((user) => ({ ...user }));

    const response = await request(app).put('/users/999').send({
      id: 999,
      name: 'Wrongly Updated Name',
      email: 'wrongly.updated@email.mail',
    });

    expect(response.body).toEqual({
      error: 'User not found',
    });
    expect(users).toEqual(originalUsers);
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//Tests for GET /users/:id/bookings
describe('GET /users/:id/bookings', () => {
  it('When GET /users/:id/bookings is called with an existing id, it should respond with the list of bookings of that particular user and the status 200', async () => {
    const expectedBookings: Booking[] = [
      {
        id: 1,
        roomId: 1,
        userId: 1,
        date: '2026-11-27',
        startTime: '14:30',
        endTime: '16:30',
      },
    ];

    const response = await request(app).get('/users/1/bookings');

    expect(response.body).toEqual(expectedBookings);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /users/:id/bookings is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const response = await request(app).get('/users/e/bookings');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /users/:id/bookings is called with the id of a non-existing user, it should respond with an error message and the status 404', async () => {
    const response = await request(app).get('/users/999/bookings');

    expect(response.body).toEqual({
      error: 'User not found',
    });
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});
