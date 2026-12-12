import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateSupplierCommand } from "../../domain/commands/update-supplier.command";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierContactName } from "../../domain/value-objects/supplier-contact-name";
import { SupplierAddress } from "../../domain/value-objects/supplier-address";
import { SupplierCity } from "../../domain/value-objects/supplier-city";
import { SupplierPostalCode } from "../../domain/value-objects/supplier-postal-code";
import { SupplierCountry } from "../../domain/value-objects/supplier-country";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import { SupplierId } from "../../domain/value-objects/supplier-id";
import { SupplierCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { UpdateSupplierRequest } from '../dtos/requests/update-supplier.request';


interface UseCase {
    execute(  updateSupplierRequest: UpdateSupplierRequest  ): Promise<void>
}

export class UpdateSupplierUseCase implements UseCase {
    
    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ){}

    async execute(updateSupplierRequest: UpdateSupplierRequest): Promise<void> {
        const { id, supplierName, contactName, address, city, postalCode, country, phone, createdAt } = updateSupplierRequest;

        const supplierId = new SupplierId(id);
        const supplier = await this.supplierRepositoryPort.findOneById(supplierId);

        if( !supplier ) throw ManagerError.notFound("Proveedor no existe");
        
        const command = new UpdateSupplierCommand(
            supplierId,
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierCountry(country),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt)
        );
        
        return this.supplierRepositoryPort.update(command)
    }
}
