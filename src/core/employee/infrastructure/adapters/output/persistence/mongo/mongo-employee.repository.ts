import { PaginationCommand } from "../../../../../../../common/domain/commands/pagination.command";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository.port";
import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeModel } from "./models/employee.model";
import { EmployeeMapper } from "./employee.mapper";

export class MongoEmployeeRepository implements EmployeeRepositoryPort {
    
    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<void> {
        const { lastName, firstName, birthDate, photo, notes } = createEmployeeCommand;

        try {
            const employee = await EmployeeModel.create({ 
                lastName: lastName.value,
                firstName: firstName.value,
                birthDate: birthDate.value,
                photo: photo.value,
                notes: notes.value,
            });
    
            await employee.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<void> {
        const { id, lastName, firstName, birthDate, photo, notes } = updateEmployeeCommand;
        try {
            await EmployeeModel.findByIdAndUpdate(id.value, {
                lastName: lastName.value,
                firstName: firstName.value,
                birthDate: birthDate.value,
                photo: photo.value,
                notes: notes.value,
            });
        } catch (error) {
            throw error;
        }
    }
    async delete(employeeId: EmployeeId): Promise<void> {
        try {
            await EmployeeModel.findByIdAndDelete(employeeId.value);
        } catch (error) {
            throw error;
        }
    }
    async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
        try {
            const employee = await EmployeeModel.findById(employeeId.value);
            
            if( !employee )return null;

            return EmployeeMapper.toDomain(employee);
        } catch (error) {
            throw error;
        }
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Employee[] | null> {
        const employees = await EmployeeModel.find();

        return employees.map((employee)=>EmployeeMapper.toDomain(employee));
    }
}