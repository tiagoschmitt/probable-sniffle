import { UserDTO } from "../dtos/user.dto";
import UserRepository from "../repositories/user.repository";
export default class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  saveUser(userDTO: UserDTO) {}

  getUser(id: string): UserDTO {
    const user = this.userRepository.getUser(id);

    return {
      id: user?.id,
      name: user?.name,
    };
  }
}
