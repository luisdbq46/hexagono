import { PermissionId } from "./permission-id";
import { PermissionName } from "./permission-name";
import { PermissionDescription } from "./permission-description";
import { PermissionCreatedAt } from "./permission-created-at";

export class Permission {

    public id: PermissionId;
    public name: PermissionName;
    public description: PermissionDescription;
    public createdAt: PermissionCreatedAt;

    constructor(
        id: PermissionId,
        name: PermissionName,
        description: PermissionDescription,
        createdAt: PermissionCreatedAt,
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            description: this.description.value,
            createdAt: this.createdAt.value,
        }
    }

}
