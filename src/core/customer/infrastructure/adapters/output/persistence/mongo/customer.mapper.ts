import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerAddress } from "../../../../../domain/value-objects/customer-address";
import { CustomerCity } from "../../../../../domain/value-objects/customer-city";
import { CustomerContactName } from "../../../../../domain/value-objects/customer-contact-name";
import { CustomerCountry } from "../../../../../domain/value-objects/customer-country";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-created-at";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerName } from "../../../../../domain/value-objects/customer-name";
import { CustomerPostalCode } from "../../../../../domain/value-objects/customer-postal-code";

export class CustomerMapper {

    static toDomain( data: {[key: string]: any} ): Customer{
        const { id, _id, customerName, contactName, address, city, postalCode, country, createdAt } = data;
        return new Customer(
            new CustomerId(id || _id),
            new CustomerName(customerName),
            new CustomerContactName(contactName),
            new CustomerAddress(address),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCountry(country),
            new CustomerCreatedAt(createdAt),
        )
    }
}
