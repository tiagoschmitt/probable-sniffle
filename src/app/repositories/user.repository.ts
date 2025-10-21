import { User } from "../models/user.model";
import { v4 as uuidv4 } from "uuid";

export default class UserRepository {
  private database: Map<string, User> = new Map();

  getUser(id: string): User | undefined {
    return this.database.get(id);
  }

  createUser(userData: User): User | undefined {
    const user = {
      ...userData,
      id: uuidv4(),
    };

    this.database.set(user.id, user);

    return user;
  }

  updateUser(id: string, userData: Partial<User>): User | undefined {
    let user = this.database.get(id);

    if (user) {
      user = {
        ...userData,
        ...user,
        updatedAt: new Date().getTime(),
      };
    }

    return user;
  }

  deleteUser(id: string): boolean {
    if (this.database.has(id)) {
      return this.database.delete(id);
    }

    return false;
  }
}
