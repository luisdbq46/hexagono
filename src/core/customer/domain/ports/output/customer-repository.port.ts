import { PaginationCommand } from "../../../../../common/domain/commands/pagination.command";
import { CreateCustomerCommand } from "../../commands/create-customer.command";
import { UpdateCustomerCommand } from "../../commands/update-customer.command";
import { Customer } from "../../value-objects/customer";
import { CustomerId } from "../../value-objects/customer-id";

export abstract class CustomerRepositoryPort {
    abstract save( createCustomerCommand: CreateCustomerCommand ): Promise<void>;
    abstract update( updateCustomerCommand: UpdateCustomerCommand ): Promise<void>;
    abstract delete( customerId: CustomerId ): Promise<void>;
    abstract findOneById( customerId: CustomerId ): Promise<Customer | null>;
    abstract findAll( paginationCommand: PaginationCommand ): Promise<Customer[] | null>;
}
