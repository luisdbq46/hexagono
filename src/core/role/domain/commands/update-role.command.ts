import { RoleName } from "../value-objects/role-name";
import { RoleDescription } from "../value-objects/role-description";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleCreatedAt } from '../value-objects/role-created-at';
import { RoleId } from '../value-objects/role-id';

export class UpdateRoleCommand {

    get permissionIds(): PermissionId[] {
        return this.permissions;
    }

    constructor(
        public id: RoleId,
        public name: RoleName,
        public description: RoleDescription,
        public permissions: PermissionId[],
        public createdAt: RoleCreatedAt,
    ){}

}
