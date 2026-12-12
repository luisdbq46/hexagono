import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdatePermissionCommand } from "../../domain/commands/update-permission.command";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionName } from "../../domain/value-objects/permission-name";
import { PermissionDescription } from "../../domain/value-objects/permission-description";
import { PermissionId } from "../../domain/value-objects/permission-id";
import { PermissionCreatedAt } from "../../domain/value-objects/permission-created-at";
import { UpdatePermissionRequest } from '../dtos/requests/update-permission.request';


interface UseCase {
    execute(  updatePermissionRequest: UpdatePermissionRequest  ): Promise<void>
}

export class UpdatePermissionUseCase implements UseCase {
    
    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort
    ){}

    async execute(updatePermissionRequest: UpdatePermissionRequest): Promise<void> {
        const { id, name, description, createdAt } = updatePermissionRequest;

        const permissionId = new PermissionId(id);
        const permission = await this.permissionRepositoryPort.findOneById(permissionId);

        if( !permission ) throw ManagerError.notFound("Permiso no existe");
        
        const command = new UpdatePermissionCommand(
            permissionId,
            new PermissionName(name),
            new PermissionDescription(description),
            new PermissionCreatedAt(createdAt)
        );
        
        return this.permissionRepositoryPort.update(command)
    }
}
