import {
  Booking,
  BookingDTO,
  NewBooking,
  NewBookingDTO,
} from '../models/booking.model';

export class BookingsMapper {
  static fromDTO(dto: BookingDTO): Booking {
    return { ...dto };
  }

  static toDTO(booking: Booking): BookingDTO {
    return { ...booking };
  }

  static fromNewBookingDTO(newDTO: NewBookingDTO): NewBooking {
    return { ...newDTO };
  }
}
