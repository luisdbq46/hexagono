export class SupplierResponse{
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
    ){}
}
