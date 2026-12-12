import { RoleId } from "../../../../../../role/domain/value-objects/role-id";
import { User } from "../../../../../domain/value-objects/user";
import { UserCreatedAt } from "../../../../../domain/value-objects/user-created-at";
import { UserEmail } from "../../../../../domain/value-objects/user-email";
import { UserId } from "../../../../../domain/value-objects/user-id";
import { UserPassword } from "../../../../../domain/value-objects/user-password";
import { UserName } from "../../../../../domain/value-objects/username";

export class UserMapper {

    static toDomain( data: {[key: string]: any} ): User{
        const { id, _id, username, email, password, roles = [], roleIds = [], createdAt } = data;
        const rolesList = roles.length > 0 ? roles : roleIds;
        return new User(
            new UserId(id || _id),
            new UserName(username),
            new UserEmail(email),
            new UserPassword(password),
            rolesList.map((role: any) => new RoleId(role?._id ? String(role._id) : (role?.value ? String(role.value) : String(role)))),
            new UserCreatedAt(createdAt),
        )
    }
}

