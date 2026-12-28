import { NewUser, NewUserDTO, User, UserDTO } from '../models/user.model';

export class UsersMapper {
  static toDTO(user: User): UserDTO {
    return { ...user };
  }

  static fromDTO(dto: UserDTO): User {
    return { ...dto };
  }

  static fromNewUserDTO(dto: NewUserDTO): NewUser {
    return { ...dto };
  }
}
