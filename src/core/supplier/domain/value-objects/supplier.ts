import { SupplierId } from "./supplier-id";
import { SupplierName } from "./supplier-name";
import { SupplierContactName } from "./supplier-contact-name";
import { SupplierAddress } from "./supplier-address";
import { SupplierCity } from "./supplier-city";
import { SupplierPostalCode } from "./supplier-postal-code";
import { SupplierCountry } from "./supplier-country";
import { SupplierPhone } from "./supplier-phone";
import { SupplierCreatedAt } from "./supplier-created-at";

export class Supplier {

    public id: SupplierId;
    public supplierName: SupplierName;
    public contactName: SupplierContactName;
    public address: SupplierAddress;
    public city: SupplierCity;
    public postalCode: SupplierPostalCode;
    public country: SupplierCountry;
    public phone: SupplierPhone;
    public createdAt: SupplierCreatedAt;

    constructor(
        id: SupplierId,
        supplierName: SupplierName,
        contactName: SupplierContactName,
        address: SupplierAddress,
        city: SupplierCity,
        postalCode: SupplierPostalCode,
        country: SupplierCountry,
        phone: SupplierPhone,
        createdAt: SupplierCreatedAt,
    ) {
        this.id = id;
        this.supplierName = supplierName;
        this.contactName = contactName;
        this.address = address;
        this.city = city;
        this.postalCode = postalCode;
        this.country = country;
        this.phone = phone;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            supplierName: this.supplierName.value,
            contactName: this.contactName.value,
            address: this.address.value,
            city: this.city.value,
            postalCode: this.postalCode.value,
            country: this.country.value,
            phone: this.phone.value,
            createdAt: this.createdAt.value,
        }
    }

}
