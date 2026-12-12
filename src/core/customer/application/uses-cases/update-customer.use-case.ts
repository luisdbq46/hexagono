import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateCustomerCommand } from "../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerName } from "../../domain/value-objects/customer-name";
import { CustomerContactName } from "../../domain/value-objects/customer-contact-name";
import { CustomerAddress } from "../../domain/value-objects/customer-address";
import { CustomerCity } from "../../domain/value-objects/customer-city";
import { CustomerPostalCode } from "../../domain/value-objects/customer-postal-code";
import { CustomerCountry } from "../../domain/value-objects/customer-country";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerCreatedAt } from "../../domain/value-objects/customer-created-at";
import { UpdateCustomerRequest } from '../dtos/requests/update-customer.request';


interface UseCase {
    execute(  updateCustomerRequest: UpdateCustomerRequest  ): Promise<void>
}

export class UpdateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(updateCustomerRequest: UpdateCustomerRequest): Promise<void> {
        const { id, customerName, contactName, address, city, postalCode, country, createdAt } = updateCustomerRequest;

        const customerId = new CustomerId(id);
        const customer = await this.customerRepositoryPort.findOneById(customerId);

        if( !customer ) throw ManagerError.notFound("Cliente no existe");
        
        const command = new UpdateCustomerCommand(
            customerId,
            new CustomerName(customerName),
            new CustomerContactName(contactName),
            new CustomerAddress(address),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCountry(country),
            new CustomerCreatedAt(createdAt)
        );
        
        return this.customerRepositoryPort.update(command)
    }
}
