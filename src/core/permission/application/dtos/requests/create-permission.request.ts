export class CreatePermissionRequest {

    constructor(
        public name: string,
        public description: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreatePermissionRequest | undefined] {
        const { name, description, createdAt = new Date() } = data;

        if(!name) return ["Nombre de permiso es requerido", undefined];
        if(!description) return ["Descripcion de permiso es requerida", undefined];

        return [undefined, new CreatePermissionRequest(name, description, createdAt)]
    }

}
