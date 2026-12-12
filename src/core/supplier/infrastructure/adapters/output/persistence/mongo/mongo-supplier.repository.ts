import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierModel } from "./models/supplier.model";
import { SupplierMapper } from "./supplier.mapper";

export class MongoSupplierRepository implements SupplierRepositoryPort {
    
    async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
        const { supplierName, contactName, address, city, postalCode, country, phone } = createSupplierCommand;

        try {
            const supplier = await SupplierModel.create({ 
                supplierName: supplierName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                country: country.value,
                phone: phone.value,
            });
    
            await supplier.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
        const { id, supplierName, contactName, address, city, postalCode, country, phone } = updateSupplierCommand;
        try {
            await SupplierModel.findByIdAndUpdate(id.value, {
                supplierName: supplierName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                country: country.value,
                phone: phone.value,
            });
        } catch (error) {
            throw error;
        }
    }
    async delete(supplierId: SupplierId): Promise<void> {
        try {
            await SupplierModel.findByIdAndDelete(supplierId.value);
        } catch (error) {
            throw error;
        }
    }
    async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
        try {
            const supplier = await SupplierModel.findById(supplierId.value);
            
            if( !supplier )return null;

            return SupplierMapper.toDomain(supplier);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Supplier[] | null> {
        const suppliers = await SupplierModel.find();

        return  suppliers.map((supplier)=>SupplierMapper.toDomain(supplier));
    }
}
