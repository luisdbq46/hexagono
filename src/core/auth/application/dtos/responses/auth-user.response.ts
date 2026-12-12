export interface AuthUser {
    user: { id: string, username: string, email: string, roles: string[], roleIds: string[], createdAt: Date },
    token: string;
}