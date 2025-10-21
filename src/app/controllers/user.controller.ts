import { UserDTO } from "../dtos/user.dto";
import UserService from "../services/user.service";

export default class UserController {
  private service: UserService;

  constructor() {
    this.service = new UserService();
  }

  getUser(req: Request, res: Response): UserDTO | undefined {
    const id = (req.body as any).id;
    if (id) {
      const user = this.service.getUser(id);

      return user;
    }
  }
}
