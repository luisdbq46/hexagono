import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateRoleCommand } from "../../domain/commands/update-role.command";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleName } from "../../domain/value-objects/role-name";
import { RoleDescription } from "../../domain/value-objects/role-description";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleId } from "../../domain/value-objects/role-id";
import { RoleCreatedAt } from "../../domain/value-objects/role-created-at";
import { UpdateRoleRequest } from '../dtos/requests/update-role.request';


interface UseCase {
    execute(  updateRoleRequest: UpdateRoleRequest  ): Promise<void>
}

export class UpdateRoleUseCase implements UseCase {
    
    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort
    ){}

    async execute(updateRoleRequest: UpdateRoleRequest): Promise<void> {
        const { id, name, description, permissions, createdAt } = updateRoleRequest;
        const perms = permissions || updateRoleRequest.permissionIds;

        const roleId = new RoleId(id);
        const role = await this.roleRepositoryPort.findOneById(roleId);

        if( !role ) throw ManagerError.notFound("Rol no existe");
        
        const command = new UpdateRoleCommand(
            roleId,
            new RoleName(name),
            new RoleDescription(description),
            perms.map((permissionId) => new PermissionId(permissionId)),
            new RoleCreatedAt(createdAt)
        );
        
        return this.roleRepositoryPort.update(command)
    }
}
