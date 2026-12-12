export class EmployeeResponse{
    constructor(
        public id: string,
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public notes: string,
        public createdAt: Date,
    ){}
}
