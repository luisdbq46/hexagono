export class UpdateRoleRequest {

    get permissionIds(): string[] {
        return this.permissions;
    }

    constructor(
        public id: string,
        public name: string,
        public description: string,
        public permissions: string[],
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateRoleRequest | undefined] {
        const { id, name, description, permissions = data.permissionIds || [], createdAt = new Date() } = data;

        if(!id) return ["Id es requerido", undefined];
        if(!name) return ["Nombre de rol es requerido", undefined];
        if(!description) return ["Descripcion de rol es requerido", undefined];
        if(!Array.isArray(permissions)) return ["Permisos debe ser un arreglo", undefined];

        return [undefined, new UpdateRoleRequest(id, name, description, permissions, createdAt)]
    }

}
