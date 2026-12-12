
import { PaginationRequest } from "../../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { PaginationLimit } from "../../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../../common/domain/value-objects/pagination-page";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { Supplier } from "../../domain/value-objects/supplier";
import { SupplierResponse } from "../dtos/responses/supplier.response";


interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<SupplierResponse[] | null>
}

export class FindAllSuppliersUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<SupplierResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const suppliers = await this.supplierRepositoryPort.findAll(command);

        if (!suppliers) throw ManagerError.notFound("Proveedores no existe");

        return suppliers.map((item: Supplier) => item.mapToPrimitive());
    }
}
