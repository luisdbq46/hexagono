import { CustomerName } from "../value-objects/customer-name";
import { CustomerContactName } from "../value-objects/customer-contact-name";
import { CustomerAddress } from "../value-objects/customer-address";
import { CustomerCity } from "../value-objects/customer-city";
import { CustomerPostalCode } from "../value-objects/customer-postal-code";
import { CustomerCountry } from "../value-objects/customer-country";
import { CustomerCreatedAt } from '../value-objects/customer-created-at';
import { CustomerId } from '../value-objects/customer-id';

export class UpdateCustomerCommand {

    constructor(
        public id: CustomerId,
        public customerName: CustomerName,
        public contactName: CustomerContactName,
        public address: CustomerAddress,
        public city: CustomerCity,
        public postalCode: CustomerPostalCode,
        public country: CustomerCountry,
        public createdAt: CustomerCreatedAt,
    ){}

}
