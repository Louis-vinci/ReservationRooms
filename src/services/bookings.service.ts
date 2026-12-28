import { bookings } from '../data/bookings.data';
import { Booking, NewBooking } from '../models/booking.model';

export class BookingsService {
  //Return the highest booking id and add 1
  public static getNewId(): number {
    return (
      bookings.reduce(
        (maxId, booking) => (booking.id > maxId ? booking.id : maxId),
        0,
      ) + 1
    );
  }

  //Return all bookings
  public static getAll(): Booking[] {
    return bookings;
  }

  //Return a booking by its id
  public static getById(id: number): Booking | undefined {
    return bookings.find((booking) => booking.id === id);
  }

  //Delete a booking by its id
  public static delete(id: number): Booking | undefined {
    const index = bookings.findIndex((booking) => booking.id === id);
    if (index === -1) return undefined;
    return bookings.splice(index, 1)[0];
  }

  //Check whether a booking overlaps with another booking and return true if it does
  public static hasAnOverlappingBooking(
    bookingToVerify: Booking | NewBooking,
  ): boolean {
    const overlappingBooking = bookings.find(
      (booking) =>
        booking.roomId === bookingToVerify.roomId &&
        booking.date === bookingToVerify.date &&
        booking.endTime > bookingToVerify.startTime &&
        booking.startTime < bookingToVerify.endTime &&
        ('id' in bookingToVerify ? bookingToVerify.id !== booking.id : true),
    );

    return overlappingBooking !== undefined;
  }

  //Create a new booking in the bookings table
  public static create(newBooking: NewBooking): Booking {
    const createdBooking: Booking = { ...newBooking, id: this.getNewId() };
    bookings.push(createdBooking);
    return createdBooking;
  }

  //Update the date, startTime and endTime of a booking
  public static update(booking: Booking): Booking | undefined {
    const index = bookings.findIndex(
      (bookingTable) => booking.id === bookingTable.id,
    );
    if (index === -1) return undefined;

    const updatedBooking = {
      ...bookings[index],
      date: booking.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
    };

    const alreadyBooked = this.hasAnOverlappingBooking(updatedBooking);
    if (alreadyBooked) return undefined;

    bookings[index] = updatedBooking;
    return bookings[index];
  }
}
