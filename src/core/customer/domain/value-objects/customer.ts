import { CustomerId } from "./customer-id";
import { CustomerName } from "./customer-name";
import { CustomerContactName } from "./customer-contact-name";
import { CustomerAddress } from "./customer-address";
import { CustomerCity } from "./customer-city";
import { CustomerPostalCode } from "./customer-postal-code";
import { CustomerCountry } from "./customer-country";
import { CustomerCreatedAt } from "./customer-created-at";

export class Customer {

    public id: CustomerId;
    public customerName: CustomerName;
    public contactName: CustomerContactName;
    public address: CustomerAddress;
    public city: CustomerCity;
    public postalCode: CustomerPostalCode;
    public country: CustomerCountry;
    public createdAt: CustomerCreatedAt;

    constructor(
        id: CustomerId,
        customerName: CustomerName,
        contactName: CustomerContactName,
        address: CustomerAddress,
        city: CustomerCity,
        postalCode: CustomerPostalCode,
        country: CustomerCountry,
        createdAt: CustomerCreatedAt,
    ) {
        this.id = id;
        this.customerName = customerName;
        this.contactName = contactName;
        this.address = address;
        this.city = city;
        this.postalCode = postalCode;
        this.country = country;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            customerName: this.customerName.value,
            contactName: this.contactName.value,
            address: this.address.value,
            city: this.city.value,
            postalCode: this.postalCode.value,
            country: this.country.value,
            createdAt: this.createdAt.value,
        }
    }

}
