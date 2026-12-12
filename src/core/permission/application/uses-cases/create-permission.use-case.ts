import { CreatePermissionCommand } from "../../domain/commands/create-permission.command";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionName } from "../../domain/value-objects/permission-name";
import { PermissionDescription } from "../../domain/value-objects/permission-description";
import { PermissionCreatedAt } from "../../domain/value-objects/permission-created-at";
import { CreatePermissionRequest } from "../dtos/requests/create-permission.request";


interface UseCase {
    execute(  createPermissionRequest: CreatePermissionRequest  ): Promise<void>
}

export class CreatePermissionUseCase implements UseCase {
    
    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort,
    ){}

    async execute(createPermissionRequest: CreatePermissionRequest): Promise<void> {
        const { name, description, createdAt } = createPermissionRequest;
        
        const command = new CreatePermissionCommand(
            new PermissionName(name),
            new PermissionDescription(description),
            new PermissionCreatedAt(createdAt)
        );
        
        return this.permissionRepositoryPort.save(command)
    }
}
