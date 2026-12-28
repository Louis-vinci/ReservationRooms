import { Request, Response, Router } from 'express';
import { Booking, BookingDTO, NewBookingDTO } from '../models/booking.model';
import { BookingsService } from '../services/bookings.service';
import { BookingsMapper } from '../mappers/booking.mapper';
import { isBookingDTO, isNewBookingDTO } from '../utils/bookings.utils';
import { users } from '../data/users.data';
import { rooms } from '../data/rooms.data';

export const bookingsController = Router();

//List all bookings
bookingsController.get('/', (_request: Request, response: Response) => {
  console.log('[GET] /bookings/');
  const bookingsDTO: BookingDTO[] = BookingsService.getAll().map((booking) =>
    BookingsMapper.toDTO(booking),
  );
  response.status(200).json(bookingsDTO);
});

//Get a booking by id
bookingsController.get('/:id', (request: Request, response: Response) => {
  console.log('[GET] /bookings/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({
      error: 'Invalid id',
    });
  }

  const booking = BookingsService.getById(id);
  if (booking === undefined) {
    return response.status(404).json({
      error: 'Booking not found',
    });
  }

  return response.status(200).json(BookingsMapper.toDTO(booking));
});

//Delete a booking by id
bookingsController.delete('/:id', (request: Request, response: Response) => {
  console.log('[DELETE] /bookings/:id');

  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({
      error: 'Invalid id',
    });
  }

  const deletedBooking = BookingsService.delete(id);
  if (deletedBooking === undefined) {
    return response.status(404).json({
      error: 'Booking not found',
    });
  }

  return response.sendStatus(204);
});

//Create a new booking
bookingsController.post('/', (request: Request, response: Response) => {
  console.log('[POST] /bookings/');

  const newBookingDTO: NewBookingDTO = request.body;
  if (!isNewBookingDTO(newBookingDTO)) {
    return response.status(400).json({
      error: 'Missing fields or invalid data',
    });
  }
  //Verification of userId and roomId
  if (users.find((user) => user.id === newBookingDTO.userId) === undefined) {
    return response.status(404).json({
      error: 'User not found',
    });
  }
  if (rooms.find((room) => room.id === newBookingDTO.roomId) === undefined) {
    return response.status(404).json({
      error: 'Room not found',
    });
  }

  //Verify if the room is already booked
  const newBooking = BookingsMapper.fromNewBookingDTO(newBookingDTO);
  if (BookingsService.hasAnOverlappingBooking(newBooking)) {
    return response.status(409).json({
      error: 'The room is already booked',
    });
  }

  const createdBooking = BookingsService.create(newBooking);
  return response.status(201).json(BookingsMapper.toDTO(createdBooking));
});

//Update a booking
bookingsController.put('/:id', (request: Request, response: Response) => {
  console.log('[PUT] /bookings/:id');
  const id = Number(request.params.id);
  const bookingDTO: BookingDTO = request.body;

  if (!Number.isInteger(id) || id < 1) {
    return response.status(400).json({
      error: 'Invalid id',
    });
  }

  if (!isBookingDTO(bookingDTO)) {
    return response.status(400).json({
      error: 'Missing fields or invalid data',
    });
  }

  if (bookingDTO.id !== id) {
    return response.status(400).json({
      error: 'Body/path id mismatch',
    });
  }

  //Verification to be sure the booking exists
  const referencedBooking: Booking | undefined = BookingsService.getById(id);
  if (!referencedBooking) {
    return response.status(404).json({
      error: 'Booking not found',
    });
  }

  const updatedBooking: Booking | undefined = BookingsService.update(
    BookingsMapper.fromDTO(bookingDTO),
  );
  if (!updatedBooking) {
    return response.status(409).json({
      error: 'The room is already booked',
    });
  }

  response.status(200).json(BookingsMapper.toDTO(updatedBooking));
});
