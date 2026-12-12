import { RoleId } from "./role-id";
import { RoleName } from "./role-name";
import { RoleDescription } from "./role-description";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleCreatedAt } from "./role-created-at";

export class Role {

    public id: RoleId;
    public name: RoleName;
    public description: RoleDescription;
    public permissions: PermissionId[];
    public createdAt: RoleCreatedAt;

    get permissionIds(): PermissionId[] {
        return this.permissions;
    }

    constructor(
        id: RoleId,
        name: RoleName,
        description: RoleDescription,
        permissions: PermissionId[],
        createdAt: RoleCreatedAt,
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.permissions = permissions;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            description: this.description.value,
            permissions: this.permissions.map((permissionId) => permissionId.value),
            permissionIds: this.permissions.map((permissionId) => permissionId.value),
            createdAt: this.createdAt.value,
        }
    }

}
