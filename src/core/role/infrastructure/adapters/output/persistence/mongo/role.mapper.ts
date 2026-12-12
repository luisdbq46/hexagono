import { PermissionId } from "../../../../../../permission/domain/value-objects/permission-id";
import { Role } from "../../../../../domain/value-objects/role";
import { RoleCreatedAt } from "../../../../../domain/value-objects/role-created-at";
import { RoleDescription } from "../../../../../domain/value-objects/role-description";
import { RoleId } from "../../../../../domain/value-objects/role-id";
import { RoleName } from "../../../../../domain/value-objects/role-name";

export class RoleMapper {

    static toDomain( data: {[key: string]: any} ): Role {
        const { id, _id, name, description, permissions = [], permissionIds = [], createdAt } = data;
        const permsList = permissions.length > 0 ? permissions : permissionIds;
        return new Role(
            new RoleId(id || _id),
            new RoleName(name),
            new RoleDescription(description),
            permsList.map((permission: any) => new PermissionId(permission?._id ? String(permission._id) : (permission?.value ? String(permission.value) : String(permission)))),
            new RoleCreatedAt(createdAt),
        )
    }
}
