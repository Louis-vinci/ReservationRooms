import { describe, it, expect } from '@jest/globals';
import { Room, NewRoomDTO, RoomDTO } from '../src/models/room.model';
import request from 'supertest';
import app from '../src/app';
import { rooms } from '../src/data/rooms.data';
import { bookings } from '../src/data/bookings.data';

//set de test get/rooms
describe('GET /rooms', () => {
  it('When GET /rooms is called, it should respond with the list of rooms and the status 200', async () => {
    const response = await request(app).get('/rooms');
    expect(response.body).toEqual(rooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with minCapacity filter, it should respond with rooms having capacity >= minCapacity and status 200', async () => {
    const response = await request(app).get('/rooms?minCapacity=15');
    const expectedRooms = rooms.filter((room) => room.capacity >= 15);
    expect(response.body).toEqual(expectedRooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with equipment filter, it should respond with matching rooms and status 200', async () => {
    const response = await request(app).get('/rooms?equipment=whiteboard');
    const expectedRooms = rooms.filter((room) =>
      room.equipment.includes('whiteboard'),
    );
    expect(response.body).toEqual(expectedRooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with floor filter, it should respond with rooms on that floor and status 200', async () => {
    const response = await request(app).get('/rooms?floor=2');
    const expectedRooms = rooms.filter((room) => room.floor === 2);
    expect(response.body).toEqual(expectedRooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with name filter, it should respond with matching rooms (case-insensitive) and status 200', async () => {
    const response = await request(app).get('/rooms?name=room');
    const expectedRooms = rooms.filter((room) =>
      room.name.toLowerCase().includes('room'),
    );
    expect(response.body).toEqual(expectedRooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with combined filters, it should respond with rooms matching all criteria and status 200', async () => {
    const response = await request(app).get(
      '/rooms?minCapacity=10&equipment=TV&floor=1',
    );
    const expectedRooms = rooms.filter(
      (room) =>
        room.capacity >= 10 &&
        room.equipment.includes('TV') &&
        room.floor === 1,
    );
    expect(response.body).toEqual(expectedRooms);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms is called with a filter matching no rooms, it should respond with an empty list and status 200', async () => {
    const response = await request(app).get('/rooms?minCapacity=999');
    expect(response.body).toEqual([]);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//set de test get/room/:id
describe('GET /rooms/:id', () => {
  it('When GET /rooms/:id is called with an existing id, it should respond with the correct room and the status 200', async () => {
    const room: Room = {
      id: 1,
      name: 'room1',
      capacity: 7,
      floor: 1,
      equipment: ['projector', 'whiteboard'],
    };

    const response = await request(app).get('/rooms/1');

    expect(response.body).toEqual(room);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const response = await request(app).get('/rooms/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When GET /rooms/:id is called but the corresponding room is absent, it should respond with an error message and the status 404', async () => {
    const response = await request(app).get('/rooms/472');

    expect(response.body).toEqual({
      error: 'Room not found',
    });
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//set de test delete/rooms/:id
describe('DELETE /rooms/:id', () => {
  it('When DELETE /rooms/:id is called with an existing id, it should remove the corresponding room and respond with the status 204', async () => {
    const room1Index = bookings.findIndex((b) => b.roomId === 1);
    if (room1Index !== -1) bookings.splice(room1Index, 1);
    const initialRoomLength = rooms.length;
    const response = await request(app).delete('/rooms/1');

    expect(rooms.find((room) => room.id === 1)).toBeUndefined();
    expect(rooms.length).toBe(initialRoomLength - 1);
    expect(response.status).toBe(204);
  });

  it('When DELETE /rooms/:id is called for a room with existing bookings, it should respond with an error message and the status 409', async () => {
    bookings.push({
      id: 1,
      roomId: 2,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    const initialRoomLength = rooms.length;
    const response = await request(app).delete('/rooms/2');

    expect(response.body).toEqual({
      error: 'Cannot delete room with existing bookings',
    });
    expect(response.status).toBe(409);
    expect(rooms.length).toBe(initialRoomLength);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When DELETE /rooms/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const initialRoomLength = rooms.length;

    const response = await request(app).delete('/rooms/e');

    expect(response.body).toEqual({
      error: 'Invalid id',
    });
    expect(response.status).toBe(400);
    expect(rooms.length).toBe(initialRoomLength);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When DELETE /rooms/:id is called but the corresponding room is absent, it should respond with an error message and the status 404', async () => {
    const initialRoomLength = rooms.length;

    const response = await request(app).delete('/rooms/472');

    expect(response.body).toEqual({
      error: 'Room not found',
    });
    expect(response.status).toBe(404);
    expect(rooms.length).toBe(initialRoomLength);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//set de test post/rooms
describe('POST /rooms', () => {
  it('When POST /rooms is called with a new and correct room, it should respond with the created room and the status 201', async () => {
    const candidateRoom: NewRoomDTO = {
      name: 'candidateRoom',
      capacity: 10,
      floor: 2,
      equipment: ['screen', 'whiteboard'],
    };
    const roomInitialLength = rooms.length;

    const response = await request(app).post('/rooms').send(candidateRoom);

    expect(response.body).toEqual({ ...candidateRoom, id: 4 });
    expect(rooms.find((room) => room.id === 4)).toEqual({
      ...candidateRoom,
      id: 4,
    });
    expect(rooms.length).toBe(roomInitialLength + 1);
    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /rooms is called with an room with missing field(s), it should respond with an error message and the status 400', async () => {
    const roomInitialLength = rooms.length;

    const response = await request(app)
      .post('/rooms')
      .send({ name: 'roomMissingEquipment', capacity: 10, floor: 2 });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(rooms.length).toBe(roomInitialLength);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When POST /rooms is called with an room with an invalid field, it should respond with an error message and the status 400', async () => {
    const roomInitialLength = rooms.length;

    const response = await request(app)
      .post('/rooms')
      .send({
        name: 'equipmentInBadFormatRoom',
        capacity: 10,
        floor: 2,
        equipment: ['screen', 1],
      });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });
    expect(response.status).toBe(400);
    expect(rooms.length).toBe(roomInitialLength);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});

//set de test put/rooms/:id
describe('PUT /rooms/:id', () => {
  it('When PUT /rooms/:id is called with a valid RoomDTO, it should respond with the updated room and the status 200', async () => {
    const updatedRoom: RoomDTO = {
      id: 2,
      name: 'Room',
      capacity: 15,
      floor: 1,
      equipment: ['screen', 'whiteboard'],
    };

    const response = await request(app).put('/rooms/2').send(updatedRoom);
    expect(response.body).toEqual(updatedRoom);
    expect(rooms.find((room) => room.id === 2)).toEqual(updatedRoom);
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /rooms/:id is called with an invalid id, it should respond with an error message and the status 400', async () => {
    const originalRooms = rooms.map((room) => ({ ...room }));
    const response = await request(app)
      .put('/rooms/e')
      .send({
        id: 'e',
        name: 'BadRoom',
        capacity: 10,
        floor: 1,
        equipment: ['screen'],
      });

    expect(response.body).toEqual({
      error: 'Invalid id',
    });

    expect(rooms).toEqual(originalRooms);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /rooms/:id is called with a mismatch between body id and the path id, it should respond with an error message and the status 400', async () => {
    const originalRooms = rooms.map((room) => ({ ...room }));
    const response = await request(app)
      .put('/rooms/3')
      .send({
        id: 2,
        name: 'BadRoom',
        capacity: 10,
        floor: 1,
        equipment: ['screen'],
      });

    expect(response.body).toEqual({
      error: 'Body/path id mismatch',
    });

    expect(rooms).toEqual(originalRooms);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /rooms/:id is called with an invalid RoomDTO, it should respond with an error message and the status 400', async () => {
    const originalRooms = rooms.map((room) => ({ ...room }));
    const response = await request(app).put('/rooms/1').send({
      id: 1,
      name: 'BadRoom',
    });

    expect(response.body).toEqual({
      error: 'Missing fields or invalid data',
    });

    expect(rooms).toEqual(originalRooms);
    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
  });

  it('When PUT /rooms/:id is called with a valid RoomDTO, but for a non-existing room, it should respond with an error message and the status 404', async () => {
    const originalRooms = rooms.map((room) => ({ ...room }));
    const response = await request(app)
      .put('/rooms/472')
      .send({
        id: 472,
        name: 'BadRoom',
        capacity: 10,
        floor: 1,
        equipment: ['screen'],
      });

    expect(response.body).toEqual({
      error: 'Room not found',
    });

    expect(rooms).toEqual(originalRooms);
    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
  });
});
