import { describe, it, expect } from '@jest/globals';
import {
  isAValidDate,
  isAValidTime,
  isBookingDTO,
  isNewBookingDTO,
} from '../src/utils/bookings.utils';

//Tests for isAValidTime
describe('isAValidTime', () => {
  it('When isAValidTime is called with the HH:mm format, it should return true', () => {
    const actual = isAValidTime('23:00');

    expect(actual).toBe(true);
  });

  it('When isAValidTime is called with another format than HH:mm, it should return false', () => {
    const actual = isAValidTime('23::30');

    expect(actual).toBe(false);
  });

  it('When isAValidTime is called with an invalid time, it should return false', () => {
    const actual = isAValidTime('25:00');

    expect(actual).toBe(false);
  });
});

//Tests for isAValidDate
describe('isAValidDate', () => {
  it('When isAValidDate is called with the YYYY-MM-DD format, it should return true', () => {
    const actual = isAValidDate('2026-11-23');

    expect(actual).toBe(true);
  });

  it('When isAValidDate is called with another format than YYYY-MM-DD, it should return false', () => {
    const actual = isAValidDate('2026-02--31');

    expect(actual).toBe(false);
  });

  it('When isAValidDate is called with a non-existent date, it should return false', () => {
    const actual = isAValidDate('2026-02-31');

    expect(actual).toBe(false);
  });
});

//Tests for isNewBookingDTO
describe('isNewBookingDTO', () => {
  it('When isNewBookingDTO is called with a valid NewBookingDTO object, it should return true', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(true);
  });

  it('When isNewBookingDTO is called with an invalid times because endTime is before startTime, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '15:30',
      endTime: '10:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with an invalid date, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with an invalid startTime, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:3',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with an invalid endTime, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:;30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with an invalid roomId, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 'e',
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with an invalid userId, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 'e',
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a NewBookingDTO object missing the roomId field, it should return false', () => {
    const actual = isNewBookingDTO({
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a NewBookingDTO object missing the userId field, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a NewBookingDTO object missing the date field, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a NewBookingDTO object missing the startTime field, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a NewBookingDTO object missing the endTime field, it should return false', () => {
    const actual = isNewBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
    });

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with a non-object value, it should return false', () => {
    const actual = isNewBookingDTO('non-object');

    expect(actual).toBe(false);
  });

  it('When isNewBookingDTO is called with null, it should return false', () => {
    const actual = isNewBookingDTO(null);

    expect(actual).toBe(false);
  });
});

//Tests for isBookingDTO
describe('isBookingDTO', () => {
  it('When isBookingDTO is called with a valid BookingDTO object, it should return true', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(true);
  });

  it('When isBookingDTO is called with an invalid times because endTime is before startTime, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '15:30',
      endTime: '10:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid date, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid startTime, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:3',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid endTime, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:;30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid roomId, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 'e',
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid userId, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 'e',
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with an invalid id, it should return false', () => {
    const actual = isBookingDTO({
      id: 'e',
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the id field, it should return false', () => {
    const actual = isBookingDTO({
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the roomId field, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the userId field, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      date: '2026-10-23',
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the date field, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      startTime: '12:30',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the startTime field, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      endTime: '15:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a BookingDTO object missing the endTime field, it should return false', () => {
    const actual = isBookingDTO({
      id: 1,
      roomId: 3,
      userId: 3,
      date: '2026-10-23',
      startTime: '12:30',
    });

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with a non-object value, it should return false', () => {
    const actual = isBookingDTO('non-object');

    expect(actual).toBe(false);
  });

  it('When isBookingDTO is called with null, it should return false', () => {
    const actual = isBookingDTO(null);

    expect(actual).toBe(false);
  });
});
