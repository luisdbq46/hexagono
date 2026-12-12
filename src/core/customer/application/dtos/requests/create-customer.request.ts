export class CreateCustomerRequest {

    constructor(
        public customerName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateCustomerRequest | undefined] {
        const { customerName, contactName, address, city, postalCode, country, createdAt = new Date() } = data;

        if(!customerName) return ["Nombre de cliente es requerido", undefined];
        if(!contactName) return ["Nombre de contacto es requerido", undefined];
        if(!address) return ["Direccion es requerida", undefined];
        if(!city) return ["Ciudad es requerida", undefined];
        if(!postalCode) return ["Codigo postal es requerido", undefined];
        if(!country) return ["Pais es requerido", undefined];

        return [undefined, new CreateCustomerRequest(customerName, contactName, address, city, postalCode, country, createdAt)]
    }

}
