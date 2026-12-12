import { CreateRoleCommand } from "../../domain/commands/create-role.command";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { RoleName } from "../../domain/value-objects/role-name";
import { RoleDescription } from "../../domain/value-objects/role-description";
import { PermissionId } from "../../../permission/domain/value-objects/permission-id";
import { RoleCreatedAt } from "../../domain/value-objects/role-created-at";
import { CreateRoleRequest } from "../dtos/requests/create-role.request";


interface UseCase {
    execute(  createRoleRequest: CreateRoleRequest  ): Promise<void>
}

export class CreateRoleUseCase implements UseCase {
    
    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort,
    ){}

    async execute(createRoleRequest: CreateRoleRequest): Promise<void> {
        const { name, description, permissions, createdAt } = createRoleRequest;
        const perms = permissions || createRoleRequest.permissionIds;

        const command = new CreateRoleCommand(
            new RoleName(name),
            new RoleDescription(description),
            perms.map((permissionId) => new PermissionId(permissionId)),
            new RoleCreatedAt(createdAt)
        );
        
        return this.roleRepositoryPort.save(command)
    }
}
