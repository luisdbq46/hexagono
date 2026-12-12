import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreatePermissionCommand } from "../../../../../domain/commands/create-permission.command";
import { UpdatePermissionCommand } from "../../../../../domain/commands/update-permission.command";
import { PermissionRepositoryPort } from "../../../../../domain/ports/output/permission-repository.port";
import { Permission } from "../../../../../domain/value-objects/permission";
import { PermissionId } from "../../../../../domain/value-objects/permission-id";
import { PermissionModel } from "./models/permission.model";
import { PermissionMapper } from "./permission.mapper";

export class MongoPermissionRepository implements PermissionRepositoryPort {
    
    async save(createPermissionCommand: CreatePermissionCommand): Promise<void> {
        const { name, description } = createPermissionCommand;

        try {
            const permission = await PermissionModel.create({ 
                name: name.value,
                description: description.value,
            });
    
            await permission.save();
        } catch (error) {
            throw error;
        }
    }

    async update(updatePermissionCommand: UpdatePermissionCommand): Promise<void> {
        const { id, name, description } = updatePermissionCommand;

        try {
            await PermissionModel.findByIdAndUpdate(id.value, {
                name: name.value,
                description: description.value,
            });
        } catch (error) {
            throw error;
        }
    }

    async delete(permissionId: PermissionId): Promise<void> {
        try {
            await PermissionModel.findByIdAndDelete(permissionId.value);
        } catch (error) {
            throw error;
        }
    }

    async findOneById(permissionId: PermissionId): Promise<Permission | null> {
        try {
            const permission = await PermissionModel.findById(permissionId.value);
            
            if( !permission ) return null;

            return PermissionMapper.toDomain(permission);
        } catch (error) {
            throw error;
        }
    }

    async findAll(paginationCommand: PaginationCommand): Promise<Permission[] | null> {
        const permissions = await PermissionModel.find();

        return permissions.map((permission) => PermissionMapper.toDomain(permission));
    }
}
