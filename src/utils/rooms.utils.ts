import { NewRoomDTO, RoomDTO } from '../models/room.model';

export function isNewRoomDTO(obj: unknown): obj is NewRoomDTO {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'name' in obj &&
    typeof obj.name === 'string' &&
    'capacity' in obj &&
    typeof obj.capacity === 'number' &&
    'floor' in obj &&
    typeof obj.floor === 'number' &&
    'equipment' in obj &&
    Array.isArray(obj.equipment) &&
    obj.equipment.every((item: unknown) => typeof item === 'string')
  );
}

export function isRoomDTO(obj: unknown): obj is RoomDTO {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    typeof obj.id === 'number' &&
    'name' in obj &&
    typeof obj.name === 'string' &&
    'capacity' in obj &&
    typeof obj.capacity === 'number' &&
    'floor' in obj &&
    typeof obj.floor === 'number' &&
    'equipment' in obj &&
    Array.isArray(obj.equipment) &&
    obj.equipment.every((item: unknown) => typeof item === 'string')
  );
}
