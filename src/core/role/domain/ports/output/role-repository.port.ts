import { CreateRoleCommand } from "../../commands/create-role.command";
import { UpdateRoleCommand } from "../../commands/update-role.command";
import { Role } from "../../value-objects/role";
import { RoleId } from "../../value-objects/role-id";
import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";




export abstract class RoleRepositoryPort {

    abstract save( createRoleCommand: CreateRoleCommand ): Promise<void>;
    abstract update( updateRoleCommand: UpdateRoleCommand ): Promise<void>;
    abstract delete( roleId: RoleId ): Promise<void>;
    abstract findOneById( roleId: RoleId ): Promise<Role | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Role[] | null>;

}
