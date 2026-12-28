import { describe, it, expect } from '@jest/globals';
import { isNewUserDTO, isUserDTO } from '../src/utils/users.utils';

//Tests for isNewUserDTO
describe('isNewUserDTO', () => {
  it('When isNewUserDTO is called with an object respecting the NewUserDTO interface, it should return true', () => {
    const actual = isNewUserDTO({
      name: 'GoodName',
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(true);
  });

  it('When isNewUserDTO is called with an object not respecting the NewUserDTO interface (without name), it should return false', () => {
    const actual = isNewUserDTO({ email: 'bad.name@email.mail' });

    expect(actual).toBe(false);
  });

  it('When isNewUserDTO is called with an object not respecting the NewUserDTO interface (without email), it should return false', () => {
    const actual = isNewUserDTO({ name: 'BadName' });

    expect(actual).toBe(false);
  });

  it('When isNewUserDTO is called with something that is not an object, it should return false', () => {
    const actual = isNewUserDTO('NotObject');

    expect(actual).toBe(false);
  });

  it('When isNewUserDTO is called with an object not respecting the NewUserDTO interface (invalid name), it should return false', () => {
    const actual = isNewUserDTO({ name: 0, email: 'bad.name@email.mail' });

    expect(actual).toBe(false);
  });

  it('When isNewUserDTO is called with an object not respecting the NewUserDTO interface (invalid email), it should return false', () => {
    const actual = isNewUserDTO({ name: 'BadName', email: 0 });

    expect(actual).toBe(false);
  });
});

//Tests for isUserDTO
describe('isUserDTO', () => {
  it('When isUserDTO is called with an object respecting the UserDTO interface, it should return true', () => {
    const actual = isUserDTO({
      id: 0,
      name: 'GoodName',
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(true);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (without id), it should return false', () => {
    const actual = isUserDTO({
      name: 'GoodName',
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (without name), it should return false', () => {
    const actual = isUserDTO({
      id: 0,
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (without email), it should return false', () => {
    const actual = isUserDTO({
      id: 0,
      name: 'GoodName',
    });

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with something that is not an object, it should return false', () => {
    const actual = isUserDTO('NotObject');

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (invalid id), it should return false', () => {
    const actual = isUserDTO({
      id: '0',
      name: 'GoodName',
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (invalid name), it should return false', () => {
    const actual = isUserDTO({
      id: 0,
      name: 0,
      email: 'good.name@email.mail',
    });

    expect(actual).toBe(false);
  });

  it('When isUserDTO is called with an object not respecting the UserDTO interface (invalid email), it should return false', () => {
    const actual = isUserDTO({
      id: 0,
      name: 'GoodName',
      email: 0,
    });

    expect(actual).toBe(false);
  });
});
