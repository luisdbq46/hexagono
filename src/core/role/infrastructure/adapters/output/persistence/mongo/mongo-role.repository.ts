import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateRoleCommand } from "../../../../../domain/commands/create-role.command";
import { UpdateRoleCommand } from "../../../../../domain/commands/update-role.command";
import { RoleRepositoryPort } from "../../../../../domain/ports/output/role-repository.port";
import { Role } from "../../../../../domain/value-objects/role";
import { RoleId } from "../../../../../domain/value-objects/role-id";
import { RoleModel } from "./models/role.model";
import { RoleMapper } from "./role.mapper";

export class MongoRoleRepository implements RoleRepositoryPort {
    
    async save(createRoleCommand: CreateRoleCommand): Promise<void> {
        const { name, description, permissions } = createRoleCommand;
        const perms = (permissions || createRoleCommand.permissionIds).map((permissionId) => permissionId.value);

        try {
            const role = await RoleModel.create({ 
                name: name.value,
                description: description.value,
                permissions: perms,
                permissionIds: perms,
            });
    
            await role.save();
        } catch (error) {
            throw error;
        }
    }

    async update(updateRoleCommand: UpdateRoleCommand): Promise<void> {
        const { id, name, description, permissions } = updateRoleCommand;
        const perms = (permissions || updateRoleCommand.permissionIds).map((permissionId) => permissionId.value);

        try {
            await RoleModel.findByIdAndUpdate(id.value, {
                name: name.value,
                description: description.value,
                permissions: perms,
                permissionIds: perms,
            });
        } catch (error) {
            throw error;
        }
    }

    async delete(roleId: RoleId): Promise<void> {
        try {
            await RoleModel.findByIdAndDelete(roleId.value);
        } catch (error) {
            throw error;
        }
    }

    async findOneById(roleId: RoleId): Promise<Role | null> {
        try {
            const role = await RoleModel.findById(roleId.value).populate("permissions");
            
            if( !role ) return null;

            return RoleMapper.toDomain(role);
        } catch (error) {
            throw error;
        }
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Role[] | null> {
        const roles = await RoleModel.find().populate("permissions");

        return roles.map((role) => RoleMapper.toDomain(role));
    }
}
