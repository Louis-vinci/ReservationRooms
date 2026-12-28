export interface Room {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface RoomDTO {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface NewRoom {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface NewRoomDTO {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}
