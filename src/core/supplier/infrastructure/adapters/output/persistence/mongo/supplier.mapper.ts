import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierAddress } from "../../../../../domain/value-objects/supplier-address";
import { SupplierCity } from "../../../../../domain/value-objects/supplier-city";
import { SupplierContactName } from "../../../../../domain/value-objects/supplier-contact-name";
import { SupplierCountry } from "../../../../../domain/value-objects/supplier-country";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";
import { SupplierPostalCode } from "../../../../../domain/value-objects/supplier-postal-code";

export class SupplierMapper {

    static toDomain( data: {[key: string]: any} ): Supplier{
        const { id, _id, supplierName, contactName, address, city, postalCode, country, phone, createdAt } = data;
        return new Supplier(
            new SupplierId(id || _id),
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierCountry(country),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt),
        )
    }
}
