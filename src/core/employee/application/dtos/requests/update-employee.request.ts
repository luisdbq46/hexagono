export class UpdateEmployeeRequest {

    constructor(
        public id: string,
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public notes: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeeRequest | undefined] {
        const { id, lastName, firstName, birthDate, photo = "", notes = "", createdAt } = data;

        if(!id) return ["Id es requerido", undefined];
        if(!lastName) return ["Apellido es requerido", undefined];
        if(!firstName) return ["Nombre es requerido", undefined];
        if(!birthDate) return ["Fecha de nacimiento de empleado es requerida", undefined];

        return [undefined, new UpdateEmployeeRequest(id, lastName, firstName, birthDate, photo, notes, createdAt)]
    }

}
