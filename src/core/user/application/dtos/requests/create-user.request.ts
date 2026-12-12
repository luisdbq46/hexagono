export class CreateUserRequest {

    get roleIds(): string[] {
        return this.roles;
    }

    constructor(
        public username: string,
        public email: string,
        public password: string,
        public roles: string[],
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateUserRequest | undefined] {
        const { username, email, password, roles = data.roleIds || [], createdAt = new Date() } = data;

        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!password) return ["Password es requerido", undefined];
        if(!Array.isArray(roles)) return ["Roles debe ser un arreglo", undefined];

        return [undefined, new CreateUserRequest(username, email, password, roles, createdAt)]
    }

}
