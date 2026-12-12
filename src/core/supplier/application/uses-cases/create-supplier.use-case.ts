import { CreateSupplierCommand } from "../../domain/commands/create-supplier.command";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierName } from "../../domain/value-objects/supplier-name";
import { SupplierContactName } from "../../domain/value-objects/supplier-contact-name";
import { SupplierAddress } from "../../domain/value-objects/supplier-address";
import { SupplierCity } from "../../domain/value-objects/supplier-city";
import { SupplierPostalCode } from "../../domain/value-objects/supplier-postal-code";
import { SupplierCountry } from "../../domain/value-objects/supplier-country";
import { SupplierPhone } from "../../domain/value-objects/supplier-phone";
import { SupplierCreatedAt } from "../../domain/value-objects/supplier-created-at";
import { CreateSupplierRequest } from "../dtos/requests/create-supplier.request";


interface UseCase {
    execute(  createSupplierRequest: CreateSupplierRequest  ): Promise<void>
}

export class CreateSupplierUseCase implements UseCase {
    
    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ){}

    async execute(createSupplierRequest: CreateSupplierRequest): Promise<void> {
        const { supplierName, contactName, address, city, postalCode, country, phone, createdAt } = createSupplierRequest;
        
        const command = new CreateSupplierCommand(
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierCountry(country),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt)
        );
        
        return this.supplierRepositoryPort.save(command)
    }
}
