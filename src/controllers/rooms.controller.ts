import { Request, Response, Router } from 'express';
import { RoomDTO } from '../models/room.model';
import { RoomsService } from '../services/rooms.service';
import { RoomsMapper } from '../mappers/room.mapper';
import { isNewRoomDTO, isRoomDTO } from '../utils/rooms.utils';
import { BookingsService } from '../services/bookings.service';

export const roomsController = Router();

roomsController.get('/', (request: Request, response: Response) => {
  console.log('[GET] /rooms/');

  const minCapacity = request.query.minCapacity
    ? Number(request.query.minCapacity)
    : undefined;
  const equipment = request.query.equipment
    ? String(request.query.equipment)
    : undefined;
  const floor =
    request.query.floor !== undefined ? Number(request.query.floor) : undefined;
  const name = request.query.name ? String(request.query.name) : undefined;
  const rooms = RoomsService.getAll({ minCapacity, equipment, floor, name });
  const roomsDTO: RoomDTO[] = rooms.map((room) => RoomsMapper.toDTO(room));
  return response.status(200).json(roomsDTO);
});

roomsController.get('/:id', (request: Request, response: Response) => {
  console.log('[GET] /rooms/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  const room = RoomsService.getById(id);
  if (room === undefined) {
    return response.status(404).json({ error: 'Room not found' });
  }

  return response.status(200).json(RoomsMapper.toDTO(room));
});

roomsController.delete('/:id', (request: Request, response: Response) => {
  console.log('[DELETE] /rooms/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  const isBooked = BookingsService.getAll().some(
    (booking) => booking.roomId === id,
  );
  if (isBooked) {
    return response
      .status(409)
      .json({ error: 'Cannot delete room with existing bookings' });
  }

  const deletedRoom = RoomsService.delete(id);
  if (deletedRoom === undefined) {
    return response.status(404).json({ error: 'Room not found' });
  }

  return response.sendStatus(204);
});

roomsController.post('/', (request: Request, response: Response) => {
  console.log('[POST] /rooms/');
  if (!isNewRoomDTO(request.body)) {
    return response
      .status(400)
      .json({ error: 'Missing fields or invalid data' });
  }
  const createdRoom = RoomsService.create(
    RoomsMapper.fromNewRoomDTO(request.body),
  );
  return response.status(201).json(RoomsMapper.toDTO(createdRoom));
});

roomsController.put('/:id', (request: Request, response: Response) => {
  console.log('[PUT] /rooms/:id');
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  if (!isRoomDTO(request.body)) {
    return response
      .status(400)
      .json({ error: 'Missing fields or invalid data' });
  }

  const candidateReplacementRoom = RoomsMapper.fromDTO(request.body);
  if (candidateReplacementRoom.id !== id) {
    return response.status(400).json({ error: 'Body/path id mismatch' });
  }

  const changedRoom = RoomsService.update(candidateReplacementRoom);
  if (changedRoom === undefined) {
    return response.status(404).json({ error: 'Room not found' });
  }

  return response.status(200).json(RoomsMapper.toDTO(changedRoom));
});
