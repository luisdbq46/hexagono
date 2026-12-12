export class CreateEmployeeRequest {

    constructor(
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public notes: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeeRequest | undefined] {
        const { lastName, firstName, birthDate, photo = "", notes = "", createdAt } = data;

        if(!lastName) return ["Apellido es requerido", undefined];
        if(!firstName) return ["Nombre es requerido", undefined];
        if(!birthDate) return ["Fecha de nacimiento de empleado es requerida", undefined];

        return [undefined, new CreateEmployeeRequest(lastName, firstName, birthDate, photo, notes, createdAt)]
    }

}
