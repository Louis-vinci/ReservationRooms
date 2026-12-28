import { describe, it, expect } from '@jest/globals';
import { UsersService } from '../src/services/users.service';
import { users } from '../src/data/users.data';

//Tests for UsersService.getAll()
describe('UsersService.getAll', () => {
  it('When method getAll is called, it should return the table users', () => {
    const actual = UsersService.getAll();

    expect(actual).toEqual(users);
  });
});

//Tests for UsersService.create()
describe('UsersService.create', () => {
  it('When method create is called with valid newUser, it should return the user created and add the user in the table users', () => {
    const originalUsersTable = UsersService.getAll();
    const newUser = { name: 'NewUser', email: 'new.user@email.mail' };
    const expected = {
      id: originalUsersTable.length + 1,
      name: 'NewUser',
      email: 'new.user@email.mail',
    };

    expect(UsersService.create(newUser)).toEqual(expected);

    users.splice(0, users.length, ...originalUsersTable);
  });

  it('When method create is called with a newUser with an exisiting mail, it should return undefined', () => {
    const originalUsersTable = UsersService.getAll();
    const newUser = { name: 'NewUser', email: 'doe@email.com' };
    const expected = UsersService.create(newUser);

    expect(expected).toBeUndefined();
    expect(users).toEqual(originalUsersTable);

    users.splice(0, users.length, ...originalUsersTable);
  });
});

//Tests for UsersService.getById()
describe('UsersService.getById', () => {
  it('When method getById is called with an existing id, it should return the user with this id', () => {
    const actual = UsersService.getById(1);

    expect(actual).toEqual(users[0]);
  });

  it('When method getById is called with a non-existing id, it should return undefined', () => {
    const actual = UsersService.getById(0);

    expect(actual).toBeUndefined();
  });
});

//Tests for UsersService.delete()
describe('UsersService.delete', () => {
  it('When method delete is called with an existing id, it should return the user deleted and remove the user from the table users', () => {
    const originalUsersTable = UsersService.getAll();
    const expected = {
      id: users[users.length - 1].id + 1,
      name: 'ToBeDeletedUser',
      email: 'tobe.deleted@user.mail',
    };
    users.push(expected);

    expect(UsersService.delete(expected.id)).toEqual(expected);
    expect(users).toEqual(originalUsersTable);
    expect(users.find((user) => user.id === expected.id)).toBeUndefined();

    users.splice(0, users.length, ...originalUsersTable);
  });

  it('When method delete is called with an non-existing id, it should return undefined', () => {
    const originalUsersTable = UsersService.getAll();

    expect(UsersService.delete(0)).toBeUndefined();
    expect(users).toEqual(originalUsersTable);

    users.splice(0, users.length, ...originalUsersTable);
  });
});

//Tests for UsersService.update()
describe('UsersService.update', () => {
  it('When method update is called with a valid User, it should return the user updated and update the user in the table users', () => {
    const originalUsersTable = UsersService.getAll();
    const actual = {
      id: 1,
      name: 'ModifiedUser',
      email: 'modified.user@email.mail',
    };

    expect(UsersService.update(actual)).toEqual(actual);
    expect(users.find((user) => user.id === actual.id)).toEqual(actual);

    users.splice(0, users.length, ...originalUsersTable);
  });

  it('When method update is called with an non-existing user (one with a non-existing id), it should return undefined', () => {
    const originalUsersTable = UsersService.getAll();

    expect(
      UsersService.update({
        id: 0,
        name: 'ModifiedUser',
        email: 'modified.user@email.mail',
      }),
    ).toBeUndefined();
    expect(users).toEqual(originalUsersTable);

    users.splice(0, users.length, ...originalUsersTable);
  });
});

//Tests for UsersService.getUserBookings()
describe('UsersService.getUserBookings', () => {
  it('When method getUserBookings is called with an existing id, it should return a table containing the bookings of the user', () => {
    const actual = UsersService.getUserBookings(3);

    expect(actual).toEqual([
      {
        id: 3,
        roomId: 3,
        userId: 3,
        date: '2026-11-20',
        startTime: '13:30',
        endTime: '15:30',
      },
      {
        id: 4,
        roomId: 3,
        userId: 3,
        date: '2026-11-20',
        startTime: '10:30',
        endTime: '13:30',
      },
    ]);
  });

  it('When method getUserBookings is called with a non-existing id, it should return undefined', () => {
    const originalUsersTable = UsersService.getAll();
    users.push({
      id: 4,
      name: 'TemporaryUser',
      email: 'temporary.user@email.mail',
    });

    expect(UsersService.getUserBookings(4)).toEqual([]);

    users.splice(0, users.length, ...originalUsersTable);
  });
});
