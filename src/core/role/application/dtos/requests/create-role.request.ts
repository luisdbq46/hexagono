export class CreateRoleRequest {

    get permissionIds(): string[] {
        return this.permissions;
    }

    constructor(
        public name: string,
        public description: string,
        public permissions: string[],
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateRoleRequest | undefined] {
        const { name, description, permissions = data.permissionIds || [], createdAt = new Date() } = data;

        if(!name) return ["Nombre de rol es requerido", undefined];
        if(!description) return ["Descripcion de rol es requerido", undefined];
        if(!Array.isArray(permissions)) return ["Permisos debe ser un arreglo", undefined];

        return [undefined, new CreateRoleRequest(name, description, permissions, createdAt)]
    }

}
