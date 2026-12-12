import { CreateSupplierCommand } from "../../commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../commands/update-supplier.command";
import { Supplier } from "../../value-objects/supplier";
import { SupplierId } from "../../value-objects/supplier-id";
import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";




export abstract class SupplierRepositoryPort {

    abstract save( createSupplierCommand: CreateSupplierCommand ): Promise<void>;
    abstract update( updateSupplierCommand: UpdateSupplierCommand ): Promise<void>;
    abstract delete( supplierId: SupplierId ): Promise<void>;
    abstract findOneById( supplierId: SupplierId ): Promise<Supplier | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Supplier[] | null>;

}
