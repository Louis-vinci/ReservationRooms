import { Room, RoomDTO, NewRoom, NewRoomDTO } from '../models/room.model';

export class RoomsMapper {
  static fromDTO(dto: RoomDTO): Room {
    return { ...dto };
  }

  static toDTO(room: Room): RoomDTO {
    return { ...room };
  }

  static fromNewRoomDTO(newDTO: NewRoomDTO): NewRoom {
    return { ...newDTO };
  }
}
