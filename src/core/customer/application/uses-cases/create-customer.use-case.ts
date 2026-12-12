import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CustomerContactName } from "../../domain/value-objects/customer-contact-name";
import { CustomerAddress } from "../../domain/value-objects/customer-address";
import { CustomerCity } from "../../domain/value-objects/customer-city";
import { CustomerPostalCode } from "../../domain/value-objects/customer-postal-code";
import { CustomerCountry } from "../../domain/value-objects/customer-country";
import { CustomerCreatedAt } from "../../domain/value-objects/customer-created-at";
import { CreateCustomerRequest } from "../dtos/requests/create-customer.request";


interface UseCase {
    execute(  createCustomerRequest: CreateCustomerRequest  ): Promise<void>
}

export class CreateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ){}

    async execute(createCustomerRequest: CreateCustomerRequest): Promise<void> {
        const { customerName, contactName, address, city, postalCode, country, createdAt } = createCustomerRequest;
        
        const command = new CreateCustomerCommand(
            new CustomerName(customerName),
            new CustomerContactName(contactName),
            new CustomerAddress(address),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCountry(country),
            new CustomerCreatedAt(createdAt)
        );
        
        return this.customerRepositoryPort.save(command)
    }
}
