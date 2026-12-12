export class CustomerResponse {
    constructor(
        public id: string,
        public customerName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public createdAt: Date,
    ){}
}
