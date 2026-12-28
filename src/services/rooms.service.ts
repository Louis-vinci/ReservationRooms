import { Room, NewRoom } from '../models/room.model';
import { rooms } from '../data/rooms.data';

export class RoomsService {
  public static getAll(filters?: {
    minCapacity?: number;
    equipment?: string;
    floor?: number;
    name?: string;
  }): Room[] {
    if (!filters) {
      return rooms;
    }
    return rooms.filter((room) => {
      //filter by minCapacity
      if (filters.minCapacity !== undefined) {
        if (room.capacity < filters.minCapacity) {
          return false;
        }
      }
      //filter by equipment
      if (filters.equipment !== undefined) {
        if (!room.equipment.includes(filters.equipment)) {
          return false;
        }
      }
      //filter by floor
      if (filters.floor !== undefined) {
        if (room.floor !== filters.floor) {
          return false;
        }
      }
      //filter by name
      if (filters.name !== undefined) {
        if (!room.name.toLowerCase().includes(filters.name.toLowerCase())) {
          return false;
        }
      }
      return true;
    });
  }

  public static getById(id: number): Room | undefined {
    return rooms.find((room) => room.id === id);
  }

  public static delete(id: number): Room | undefined {
    const roomToDelete = rooms.findIndex((room) => room.id === id);
    if (roomToDelete === -1) {
      return undefined;
    }
    return rooms.splice(roomToDelete, 1)[0];
  }

  public static create(newRoom: NewRoom): Room {
    const lastId = rooms.length > 0 ? rooms[rooms.length - 1].id : 0;
    const presentRoom: Room = { ...newRoom, id: lastId + 1 };
    rooms.push(presentRoom);
    return presentRoom;
  }

  public static update(changedRoom: Room): Room | undefined {
    const index = rooms.findIndex((room) => room.id === changedRoom.id);
    if (index === -1) {
      return undefined;
    }
    rooms[index] = { ...changedRoom };
    return rooms[index];
  }
}
