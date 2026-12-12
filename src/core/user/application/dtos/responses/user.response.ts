export class UserResponse{
    constructor(
        public id: string,
        public username: string,
        public email: string,
        public roles: string[],
        public createdAt: Date,
        public roleIds: string[] = roles,
    ){}
}
