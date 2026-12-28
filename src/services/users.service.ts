import { users } from '../data/users.data';
import { Booking } from '../models/booking.model';
import { NewUser, User } from '../models/user.model';
import { BookingsService } from './bookings.service';

export class UsersService {
  public static getAll(): User[] {
    return users;
  }

  public static create(newUser: NewUser): User | undefined {
    if (users.find((user) => user.email === newUser.email) !== undefined) {
      return undefined;
    }
    return users[
      users.push({ ...newUser, id: users[users.length - 1].id + 1 }) - 1
    ];
  }

  public static getById(id: number): User | undefined {
    return users.find((user) => user.id === id);
  }

  public static delete(id: number): User | undefined {
    const indexUserToBeDeleted = users.findIndex((user) => user.id === id);
    if (indexUserToBeDeleted === -1) {
      return undefined;
    }
    return users.splice(indexUserToBeDeleted, 1)[0];
  }

  public static update(updatedUser: User): User | undefined {
    const index = users.findIndex((user) => user.id === updatedUser.id);
    if (index === -1) {
      return undefined;
    }

    users[index] = { ...updatedUser };
    return users[index];
  }

  public static getUserBookings(id: number): Booking[] {
    return BookingsService.getAll().filter((booking) => booking.userId === id);
  }
}
