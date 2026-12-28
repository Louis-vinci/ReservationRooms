import { Router, Request, Response } from 'express';
import { UserDTO } from '../models/user.model';
import { UsersMapper } from '../mappers/user.mapper';
import { UsersService } from '../services/users.service';
import { isNewUserDTO, isUserDTO } from '../utils/users.utils';
import { BookingsMapper } from '../mappers/booking.mapper';
import { BookingsService } from '../services/bookings.service';

export const usersController = Router();

usersController.get('/', (request: Request, response: Response) => {
  console.log('[GET] /users/');
  const userDTOs: UserDTO[] = UsersService.getAll().map((user) =>
    UsersMapper.toDTO(user),
  );
  response.status(200).json(userDTOs);
});

usersController.post('/', (request: Request, response: Response) => {
  console.log('[POST] /users/');
  if (!isNewUserDTO(request.body)) {
    return response
      .status(400)
      .json({ error: 'Missing fields or invalid data' });
  }

  const userCreated = UsersService.create(
    UsersMapper.fromNewUserDTO(request.body),
  );
  if (userCreated === undefined) {
    return response
      .status(400)
      .json({ error: 'Missing fields or invalid data' });
  }
  response.status(201).json(UsersMapper.toDTO(userCreated));
});

usersController.get('/:id', (request: Request, response: Response) => {
  console.log('[GET] /users/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  const user = UsersService.getById(id);
  if (user === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  return response.status(200).json(UsersMapper.toDTO(user));
});

usersController.delete('/:id', (request: Request, response: Response) => {
  console.log('[DELETE] /users/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  if (
    BookingsService.getAll().filter((booking) => booking.userId === id)
      .length !== 0
  ) {
    return response
      .status(409)
      .json({ error: 'User still has at least one booking' });
  }

  const deletedUser = UsersService.delete(id);
  if (deletedUser === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  return response.sendStatus(204);
});

usersController.put('/:id', (request: Request, response: Response) => {
  console.log('[PUT] /users/:id');
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  if (!isUserDTO(request.body)) {
    return response
      .status(400)
      .json({ error: 'Missing fields or invalid data' });
  }

  const userToBeUpdated = UsersMapper.fromDTO(request.body);
  if (userToBeUpdated.id !== id) {
    return response.status(400).json({ error: 'Body/path id mismatch' });
  }

  const updatedUser = UsersService.update(userToBeUpdated);
  if (updatedUser === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  response.status(200).json(UsersMapper.toDTO(updatedUser));
});

usersController.get('/:id/bookings', (request: Request, response: Response) => {
  console.log('[GET] /users/:id/bookings');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({ error: 'Invalid id' });
  }

  if (UsersService.getById(id) === undefined) {
    return response.status(404).json({ error: 'User not found' });
  }

  return response
    .status(200)
    .json(
      UsersService.getUserBookings(id).map((booking) =>
        BookingsMapper.toDTO(booking),
      ),
    );
});
