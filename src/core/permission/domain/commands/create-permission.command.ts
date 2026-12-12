import { PermissionName } from "../value-objects/permission-name";
import { PermissionDescription } from "../value-objects/permission-description";
import { PermissionCreatedAt } from '../value-objects/permission-created-at';

export class CreatePermissionCommand {

    constructor(
        public name: PermissionName,
        public description: PermissionDescription,
        public createdAt: PermissionCreatedAt,
    ){}

}
