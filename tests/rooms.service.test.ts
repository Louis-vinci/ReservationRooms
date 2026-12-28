import { RoomsService } from '../src/services/rooms.service';
import { describe, it, expect } from '@jest/globals';
import { rooms } from '../src/data/rooms.data';

describe('RoomsService', () => {
  describe('RoomsService.getAll', () => {
    it('When getAll is called without filters, it should return all rooms', () => {
      const actual = RoomsService.getAll();
      expect(actual).toEqual(rooms);
    });
    it('When getAll is called with name filter, it should return rooms matching the keyword (case-insensitive)', () => {
      const actual = RoomsService.getAll({ name: 'ROOM1' });
      expect(
        actual.every((room) => room.name.toLowerCase().includes('room1')),
      ).toBe(true);
    });
    it('When getAll is called with floor filter, it should return rooms on that floor', () => {
      const actual = RoomsService.getAll({ floor: 2 });
      expect(actual.every((room) => room.floor === 2)).toBe(true);
    });
    it('When getAll is called with minCapacity filter, it should return rooms with capacity >= minCapacity', () => {
      const actual = RoomsService.getAll({ minCapacity: 10 });
      expect(actual.every((room) => room.capacity >= 10)).toBe(true);
    });
    it('When getAll is called with equipment filter, it should return rooms having that equipment', () => {
      const actual = RoomsService.getAll({ equipment: 'projector' });
      expect(actual.every((room) => room.equipment.includes('projector'))).toBe(
        true,
      );
    });
    it('When getAll is called with multiple combined filters, it should satisfy all criteria', () => {
      const actual = RoomsService.getAll({
        minCapacity: 5,
        equipment: 'projector',
        floor: 1,
      });
      expect(
        actual.every(
          (room) =>
            room.capacity >= 5 &&
            room.equipment.includes('projector') &&
            room.floor === 1,
        ),
      ).toBe(true);
    });

    describe('RoomsService.getById', () => {
      it('When getById is called with an existing id, it should return the corresponding room', () => {
        const actual = RoomsService.getById(1);
        expect(actual).toEqual(rooms.find((r) => r.id === 1));
      });
      it('When getById is called with a non-existent id, it should return undefined', () => {
        const actual = RoomsService.getById(999);
        expect(actual).toBeUndefined();
      });
    });

    describe('RoomsService.create', () => {
      it('When create is called with a NewRoom, it should add the room to the table and return it', () => {
        const originalLength = rooms.length;
        const newRoom = {
          name: 'Room Test',
          capacity: 20,
          floor: 1,
          equipment: ['whiteboard'],
        };
        const actual = RoomsService.create(newRoom);
        expect(actual).toEqual({ id: expect.any(Number), ...newRoom });
        expect(rooms.length).toBe(originalLength + 1);
      });
    });

    describe('RoomsService.update', () => {
      it('When update is called with a valid Room, it should update the room and return it', () => {
        const updatedRoom = {
          id: 1,
          name: 'Updated Room A',
          capacity: 15,
          floor: 2,
          equipment: ['projector'],
        };
        const actual = RoomsService.update(updatedRoom);
        expect(actual).toEqual(updatedRoom);
        expect(RoomsService.getById(1)).toEqual(updatedRoom);
      });
      it('When update is called with a non-existent room id, it should return undefined', () => {
        const updatedRoom = {
          id: 472,
          name: ' unrealRoom',
          capacity: 10,
          floor: 1,
          equipment: [],
        };
        const actual = RoomsService.update(updatedRoom);
        expect(actual).toBeUndefined();
      });
    });

    describe('RoomsService.delete', () => {
      it('When delete is called with an existing id, it should remove and return the deleted room', () => {
        const roomToDelete = rooms[0];
        const actual = RoomsService.delete(roomToDelete.id);
        expect(actual).toEqual(roomToDelete);
        expect(RoomsService.getById(roomToDelete.id)).toBeUndefined();
      });
      it('When delete is called with a non-existent id, it should return undefined', () => {
        const originalLength = rooms.length;
        const actual = RoomsService.delete(472);
        expect(actual).toBeUndefined();
        expect(rooms.length).toBe(originalLength);
      });
    });
  });
});
