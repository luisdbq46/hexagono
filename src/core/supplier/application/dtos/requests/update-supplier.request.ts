export class UpdateSupplierRequest {

    constructor(
        public id: string,
        public supplierName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public phone: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateSupplierRequest | undefined] {
        const { id, supplierName, contactName, address, city, postalCode, country, phone, createdAt } = data;

        if(!id) return ["Id es requerido", undefined];
        if(!supplierName) return ["Nombre de proveedor es requerido", undefined];
        if(!contactName) return ["Nombre de contacto es requerido", undefined];
        if(!address) return ["Direccion es requerido", undefined];
        if(!city) return ["Ciudad es requerido", undefined];
        if(!postalCode) return ["Codigo postal es requerido", undefined];
        if(!country) return ["Pais es requerido", undefined];
        if(!phone) return ["Telefono es requerido", undefined];

        return [undefined, new UpdateSupplierRequest(id, supplierName, contactName, address, city, postalCode, country, phone, createdAt)]
    }

}
