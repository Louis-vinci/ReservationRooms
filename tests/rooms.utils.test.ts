import { isNewRoomDTO, isRoomDTO } from '../src/utils/rooms.utils';
import { describe, it, expect } from '@jest/globals';

// set de test for isNewRoomDTO
describe('isNewRoomDTO', () => {
  it('When isNewRoomDTO is called with a valid NewRoomDTO object, it should return true', () => {
    const validDTO = {
      name: 'room1',
      capacity: 7,
      floor: 1,
      equipment: ['projector', 'whiteboard'],
    };
    expect(isNewRoomDTO(validDTO)).toBe(true);
  });
  it.each<[unknown, string]>([
    [
      { name: 472, capacity: 7, floor: 1, equipment: ['projector'] },
      'invalid name type',
    ],
    [
      { name: 'room', capacity: 'a', floor: 1, equipment: ['projector'] },
      'invalid capacity type',
    ],
    [
      { name: 'room', capacity: 7, floor: 'a', equipment: ['projector'] },
      'invalid floor type',
    ],
    [
      { name: 'room', capacity: 7, floor: 1, equipment: 'projector' },
      'equipment not an array',
    ],
    [
      { name: 'room', capacity: 7, floor: 1, equipment: ['projector', 472] },
      'equipment item is not string',
    ],
    [null, 'null value'],
  ])(
    'When isNewRoomDTO is called with invalid data (%s), it should return false',
    (invalidDTO, _description) => {
      expect(isNewRoomDTO(invalidDTO as unknown)).toBe(false);
    },
  );
});

// set de test for isRoomDTO
describe('isRoomDTO', () => {
  it('When isRoomDTO is called with a valid RoomDTO object, it should return true', () => {
    const validDTO = {
      id: 1,
      name: 'room1',
      capacity: 7,
      floor: 1,
      equipment: ['projector', 'whiteboard'],
    };
    expect(isRoomDTO(validDTO)).toBe(true);
  });
  it.each<[unknown, string]>([
    [
      {
        id: 'a',
        name: 'room',
        capacity: 7,
        floor: 1,
        equipment: ['projector'],
      },
      'invalid id type',
    ],
    [
      { id: 1, name: 472, capacity: 7, floor: 1, equipment: ['projector'] },
      'invalid name type',
    ],
    [
      {
        id: 1,
        name: 'room',
        capacity: 'a',
        floor: 1,
        equipment: ['projector'],
      },
      'invalid capacity type',
    ],
    [
      {
        id: 1,
        name: 'room',
        capacity: 7,
        floor: 'a',
        equipment: ['projector'],
      },
      'invalid floor type',
    ],
    [
      { id: 1, name: 'room', capacity: 7, floor: 1, equipment: 'projector' },
      'equipment not an array',
    ],
    [
      {
        id: 1,
        name: 'room',
        capacity: 7,
        floor: 1,
        equipment: ['projector', 472],
      },
      'equipment item is not string',
    ],
    [null, 'null value'],
  ])(
    'When isRoomDTO is called with invalid data (%s), it should return false',
    (invalidDTO, _description) => {
      expect(isRoomDTO(invalidDTO as unknown)).toBe(false);
    },
  );
});
