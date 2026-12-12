import { UserCreatedAt } from "./user-created-at";
import { UserEmail } from "./user-email";
import { UserId } from "./user-id";
import { UserPassword } from "./user-password";
import { UserName } from "./username";
import { RoleId } from "../../../role/domain/value-objects/role-id";

export class User {

    public id: UserId;
    public username: UserName;
    public email: UserEmail;
    public password: UserPassword;
    public roles: RoleId[];
    public createdAt: UserCreatedAt;

    get roleIds(): RoleId[] {
        return this.roles;
    }

    constructor(
        id: UserId,
        username: UserName,
        email: UserEmail,
        password: UserPassword,
        roles: RoleId[],
        createdAt: UserCreatedAt,
    ) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.roles = roles;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            username: this.username.value,
            email: this.email.value,
            password: this.password.value,
            roles: this.roles.map((roleId) => roleId.value),
            roleIds: this.roles.map((roleId) => roleId.value),
            createdAt: this.createdAt.value,
        }
    }

}
