export class UpdatePermissionRequest {

    constructor(
        public id: string,
        public name: string,
        public description: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdatePermissionRequest | undefined] {
        const { id, name, description, createdAt = new Date() } = data;

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre de permiso es requerido", undefined];
        if(!description) return ["Descripcion de permiso es requerida", undefined];

        return [undefined, new UpdatePermissionRequest(id, name, description, createdAt)]
    }

}
