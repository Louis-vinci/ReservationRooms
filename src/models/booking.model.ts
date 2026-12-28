export interface Booking {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface BookingDTO {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface NewBooking {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface NewBookingDTO {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}
