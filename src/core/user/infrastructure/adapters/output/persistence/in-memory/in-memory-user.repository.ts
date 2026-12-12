import { PaginationCommand } from '../../../../../../../common/domain/commands/pagination.command';
import { CreateUserCommand } from '../../../../../domain/commands/create-user.command';
import { UpdateUserCommand } from '../../../../../domain/commands/update-user.command';
import { UserRepositoryPort } from '../../../../../domain/ports/output/user-repository.port';
import { User } from '../../../../../domain/value-objects/user';
import { UserCreatedAt } from '../../../../../domain/value-objects/user-created-at';
import { UserEmail } from '../../../../../domain/value-objects/user-email';
import { UserId } from '../../../../../domain/value-objects/user-id';
import { UserPassword } from '../../../../../domain/value-objects/user-password';
import { UserName } from '../../../../../domain/value-objects/username';


export class InMemoryUserRepository implements UserRepositoryPort {

    private users: User[] = [
        new User(
            new UserId("111111"),
            new UserName("ing-reyes"),
            new UserEmail("reyes@google.com"),
            new UserPassword("1234567"),
            [],
            new UserCreatedAt(new Date()),
        )
    ]

    async save(createUserCommand: CreateUserCommand): Promise<void> {
        const { email, username, password, roles, createdAt } = createUserCommand;
        const user = new User(
            new UserId((this.users.length + 1).toString()),
            new UserName(username.value),
            new UserEmail(email.value),
            new UserPassword(password.value),
            roles || createUserCommand.roleIds || [],
            new UserCreatedAt(createdAt.value),
        );

        this.users.push(user);
    }
    async update(updateUserCommand: UpdateUserCommand): Promise<void> {
        const { id, username, email, password, roles, createdAt } = updateUserCommand;
        const index = this.users.findIndex((user) => user.id.value === id.value);
        if (index !== -1) {
            this.users[index] = new User(
                id,
                new UserName(username.value),
                new UserEmail(email.value),
                new UserPassword(password.value),
                roles || updateUserCommand.roleIds || [],
                new UserCreatedAt(createdAt.value),
            );
        }
    }
    async delete(userId: UserId): Promise<void> {
        this.users = this.users.filter((user) => user.id.value !== userId.value)
    }
    async findOneById(userId: UserId): Promise<User | null> {
        return this.users.find((user) => user.id.value === userId.value) ?? null;
    }
    async findOneByEmail(userEmail: UserEmail): Promise<User | null> {
        return this.users.find((user) => user.email.value === userEmail.value) ?? null;
    }
    async findAll(paginationCommand: PaginationCommand): Promise<User[] | null> {
        return this.users
    }
}

