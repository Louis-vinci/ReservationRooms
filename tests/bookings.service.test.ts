import { describe, it, expect } from '@jest/globals';
import { BookingsService } from '../src/services/bookings.service';
import { bookings } from '../src/data/bookings.data';

//Tests for BookingsService.getNewId()
describe('BookingsService.getNewId', () => {
  it('When getNewId is called, it should return the highest id in bookings and add 1', () => {
    const actual = BookingsService.getNewId();

    expect(actual).toBe(5);
  });
});

//Tests for BookingsService.getAll()
describe('BookingsService.getAll', () => {
  it('When getAll is called, it should return the bookings table', () => {
    const actual = BookingsService.getAll();

    expect(actual).toEqual(bookings);
  });
});

//Tests for BookingsService.getById()
describe('BookingsService.getById', () => {
  it('When getById is called with an existing id, it should return the booking corresponding to the id', () => {
    const actual = BookingsService.getById(2);

    expect(actual).toEqual({
      id: 2,
      roomId: 2,
      userId: 2,
      date: '2026-11-25',
      startTime: '15:30',
      endTime: '17:30',
    });
  });

  it('When getById is called with a non-existent id, it should return undefined', () => {
    const actual = BookingsService.getById(999);

    expect(actual).toBeUndefined();
  });
});

//Tests for BookingsService.hasAnOverlappingBooking()
describe('BookingsService.hasAnOverlappingBooking', () => {
  it('When hasAnOverlappingBooking is called with a booking that overlaps with another booking, it should return true', () => {
    const booking = {
      id: 9,
      roomId: 3,
      userId: 3,
      date: '2026-11-20',
      startTime: '14:30',
      endTime: '16:30',
    };

    const actual = BookingsService.hasAnOverlappingBooking(booking);

    expect(actual).toBe(true);
  });

  it('When hasAnOverlappingBooking is called with a booking that does not overlap with another booking, it should return false', () => {
    const booking = {
      id: 9,
      roomId: 2,
      userId: 1,
      date: '2026-11-20',
      startTime: '13:30',
      endTime: '15:30',
    };

    const actual = BookingsService.hasAnOverlappingBooking(booking);

    expect(actual).toBe(false);
  });
});

//Tests for BookingsService.delete()
describe('BookingsService.delete', () => {
  it('When delete is called with an existing id, it should return the deleted booking', () => {
    const actual = BookingsService.delete(1);

    expect(actual).toEqual({
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '14:30',
      endTime: '16:30',
    });
    expect(bookings.find((booking) => booking.id === 1)).toBeUndefined();
  });

  it('When delete is called with a non-existent id, the function fails to delete the booking and returns undefined', () => {
    const originalSize = bookings.length;

    const actual = BookingsService.delete(999);

    expect(actual).toBeUndefined();
    expect(bookings.length).toBe(originalSize);
  });
});

//Tests for BookingsService.create()
describe('BookingsService.create', () => {
  it('When create is called with a NewBooking, it should add a new booking to the bookings table and return the created booking', () => {
    const originalSize = bookings.length;
    const createdBooking = {
      roomId: 3,
      userId: 3,
      date: '2026-11-21',
      startTime: '12:30',
      endTime: '15:30',
    };

    const actual = BookingsService.create(createdBooking);

    expect(actual).toEqual({ id: 5, ...createdBooking });
    expect(bookings.find((booking) => booking.id === 5)).toEqual({
      id: 5,
      ...createdBooking,
    });
    expect(bookings.length).toBe(originalSize + 1);
  });
});

//Tests for BookingsService.update()
describe('BookingsService.update', () => {
  it('When update is called with a valid Booking, it should update the booking and return the updated booking', () => {
    const originalSize = bookings.length;
    const updatedBooking = {
      id: 5,
      roomId: 999,
      userId: 999,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    };
    const expectedBooking = {
      id: 5,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    };

    const actual = BookingsService.update(updatedBooking);

    expect(actual).toEqual(expectedBooking);
    expect(bookings.find((booking) => booking.id === 5)).toEqual(
      expectedBooking,
    );
    expect(bookings.length).toBe(originalSize);
  });

  it('When update is called with a booking that overlaps with another booking, it should return undefined', () => {
    const originalSize = bookings.length;
    const updatedBooking = {
      id: 5,
      roomId: 3,
      userId: 3,
      date: '2026-11-20',
      startTime: '12:30',
      endTime: '15:30',
    };
    const originalBooking = {
      id: 5,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    };

    const actual = BookingsService.update(updatedBooking);

    expect(actual).toBeUndefined();
    expect(bookings.find((booking) => booking.id === 5)).toEqual(
      originalBooking,
    );
    expect(bookings.length).toBe(originalSize);
  });

  it('When update is called with a non-existent booking, it should return undefined', () => {
    const originalBookings = bookings.map((booking) => ({ ...booking }));
    const updatedBooking = {
      id: 9,
      roomId: 3,
      userId: 3,
      date: '2026-11-20',
      startTime: '12:30',
      endTime: '15:30',
    };

    const actual = BookingsService.update(updatedBooking);

    expect(actual).toBeUndefined();
    expect(bookings).toEqual(originalBookings);
  });
});
