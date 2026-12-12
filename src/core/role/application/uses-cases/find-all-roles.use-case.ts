
import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { RoleRepositoryPort } from "../../domain/ports/output/role-repository.port";
import { Role } from "../../domain/value-objects/role";
import { RoleResponse } from "../dtos/responses/role.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<RoleResponse[] | null>
}

export class FindAllRolesUseCase implements UseCase {

    constructor(
        private readonly roleRepositoryPort: RoleRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<RoleResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const roles = await this.roleRepositoryPort.findAll(command);

        if (!roles) throw ManagerError.notFound("Roles no existe");

        return roles.map((item: Role) => item.mapToPrimitive());
    }
}
