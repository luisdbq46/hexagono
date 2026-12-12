import { CreatePermissionCommand } from "../../commands/create-permission.command";
import { UpdatePermissionCommand } from "../../commands/update-permission.command";
import { Permission } from "../../value-objects/permission";
import { PermissionId } from "../../value-objects/permission-id";
import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";




export abstract class PermissionRepositoryPort {

    abstract save( createPermissionCommand: CreatePermissionCommand ): Promise<void>;
    abstract update( updatePermissionCommand: UpdatePermissionCommand ): Promise<void>;
    abstract delete( permissionId: PermissionId ): Promise<void>;
    abstract findOneById( permissionId: PermissionId ): Promise<Permission | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Permission[] | null>;

}
