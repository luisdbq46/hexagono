import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repository.port";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerModel } from "./models/customer.model";
import { CustomerMapper } from "./customer.mapper";

export class MongoCustomerRepository implements CustomerRepositoryPort {
    
    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const { customerName, contactName, address, city, postalCode, country } = createCustomerCommand;

        try {
            const customer = await CustomerModel.create({ 
                customerName: customerName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                country: country.value,
            });
    
            await customer.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        const { id, customerName, contactName, address, city, postalCode, country } = updateCustomerCommand;
        try {
            await CustomerModel.findByIdAndUpdate(id.value, {
                customerName: customerName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                country: country.value,
            });
        } catch (error) {
            throw error;
        }
    }
    async delete(customerId: CustomerId): Promise<void> {
        try {
            await CustomerModel.findByIdAndDelete(customerId.value);
        } catch (error) {
            throw error;
        }
    }
    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        try {
            const customer = await CustomerModel.findById(customerId.value);
            
            if( !customer )return null;

            return CustomerMapper.toDomain(customer);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Customer[] | null> {
        const customers = await CustomerModel.find();

        return customers.map((customer)=>CustomerMapper.toDomain(customer));
    }
}