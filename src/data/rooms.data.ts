import { Room } from '../models/room.model';

export const rooms: Room[] = [
  {
    id: 1,
    name: 'room1',
    capacity: 7,
    floor: 1,
    equipment: ['projector', 'whiteboard'],
  },
  { id: 2, name: 'room2', capacity: 6, floor: 2, equipment: ['bed', 'chair'] },
  { id: 3, name: 'room3', capacity: 42, floor: 3, equipment: ['TV', 'bath'] },
];
