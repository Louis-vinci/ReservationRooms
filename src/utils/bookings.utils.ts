import { BookingDTO, NewBookingDTO } from '../models/booking.model';

//Use a regex to verify if text is using the HH:mm format
export function isAValidTime(text: string): boolean {
  return /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/.test(text);
}

//Use a regex to verify if text is using the YYYY-MM-DD format
export function isAValidDate(text: string): boolean {
  if (!/^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|2[0-9]|3[0-1])$/.test(text))
    return false;

  //Checking if it's a real date, for example 2026-02-31 doesn't exist
  //If it's an invalid date, new Date() could alter it
  //We compare it to the original date with startsWith()
  const date = new Date(text);
  return !isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

//Check if obj is a NewBookingDTO
export function isNewBookingDTO(obj: unknown): obj is NewBookingDTO {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'roomId' in obj &&
    typeof obj.roomId === 'number' &&
    'userId' in obj &&
    typeof obj.userId === 'number' &&
    'date' in obj &&
    typeof obj.date === 'string' &&
    isAValidDate(obj.date) &&
    'startTime' in obj &&
    typeof obj.startTime === 'string' &&
    isAValidTime(obj.startTime) &&
    'endTime' in obj &&
    typeof obj.endTime === 'string' &&
    isAValidTime(obj.endTime) &&
    obj.endTime > obj.startTime
  );
}

//Check if obj is a BookingDTO
export function isBookingDTO(obj: unknown): obj is BookingDTO {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    typeof obj.id === 'number' &&
    'roomId' in obj &&
    typeof obj.roomId === 'number' &&
    'userId' in obj &&
    typeof obj.userId === 'number' &&
    'date' in obj &&
    typeof obj.date === 'string' &&
    isAValidDate(obj.date) &&
    'startTime' in obj &&
    typeof obj.startTime === 'string' &&
    isAValidTime(obj.startTime) &&
    'endTime' in obj &&
    typeof obj.endTime === 'string' &&
    isAValidTime(obj.endTime) &&
    obj.endTime > obj.startTime
  );
}
