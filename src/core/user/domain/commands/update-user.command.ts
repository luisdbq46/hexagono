import { UserName } from "../value-objects/username";
import { UserEmail } from '../value-objects/user-email';
import { UserPassword } from '../value-objects/user-password';
import { UserCreatedAt } from '../value-objects/user-created-at';
import { UserId } from '../value-objects/user-id';
import { RoleId } from "../../../role/domain/value-objects/role-id";

export class UpdateUserCommand {

    get roleIds(): RoleId[] {
        return this.roles;
    }

    constructor(
        public id: UserId,
        public username: UserName,
        public email: UserEmail,
        public password: UserPassword,
        public roles: RoleId[],
        public createdAt: UserCreatedAt,
    ){}

}
