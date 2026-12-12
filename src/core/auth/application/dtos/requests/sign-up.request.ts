export class SignUpRequest {

    constructor(
        public username: string,
        public email: string,
        public password: string,
        public roles: string[] = [],
    ) { }

    get roleIds(): string[] {
        return this.roles;
    }

    static validate(data: { [key: string]: any }): [string | undefined, SignUpRequest | undefined] {
        const { username, email, password, roles = data.roleIds || [] } = data;

        if(!username) return ["Username es requerido", undefined];
        if(!email) return ["Email es requerido", undefined];
        if(!password) return ["Password es requerido", undefined];
        if(!Array.isArray(roles)) return ["Roles debe ser un arreglo", undefined];

        return [undefined, new SignUpRequest(username, email, password, roles)]
    }

}