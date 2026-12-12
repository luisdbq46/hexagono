import { PermissionName } from "../value-objects/permission-name";
import { PermissionDescription } from "../value-objects/permission-description";
import { PermissionCreatedAt } from '../value-objects/permission-created-at';
import { PermissionId } from '../value-objects/permission-id';

export class UpdatePermissionCommand {

    constructor(
        public id: PermissionId,
        public name: PermissionName,
        public description: PermissionDescription,
        public createdAt: PermissionCreatedAt,
    ){}

}
