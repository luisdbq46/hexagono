
import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { PermissionRepositoryPort } from "../../domain/ports/output/permission-repository.port";
import { PermissionResponse } from "../dtos/responses/permission.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<PermissionResponse[] | null>
}

export class FindAllPermissionsUseCase implements UseCase {

    constructor(
        private readonly permissionRepositoryPort: PermissionRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<PermissionResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const permissions = await this.permissionRepositoryPort.findAll(command);

        if (!permissions) throw ManagerError.notFound("Permisos no existe");

        return permissions.map((item) => item.mapToPrimitive());
    }
}
