import { ManagerError } from "../../../../common/domain/errors/manager.error";
import { UpdateEmployeeCommand } from "../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name";
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name";
import { EmployeeBirthDate } from "../../domain/value-objects/employee-birth-date";
import { EmployeePhoto } from "../../domain/value-objects/employee-photo";
import { EmployeeNotes } from "../../domain/value-objects/employee-notes";
import { EmployeeId } from "../../domain/value-objects/employee-id";
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-created-at";
import { UpdateEmployeeRequest } from '../dtos/requests/update-employee.request';


interface UseCase {
    execute(  updateEmployeeRequest: UpdateEmployeeRequest  ): Promise<void>
}

export class UpdateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort
    ){}

    async execute(updateEmployeeRequest: UpdateEmployeeRequest): Promise<void> {
        const { id, lastName, firstName, birthDate, photo, notes, createdAt } = updateEmployeeRequest;

        const employeeId = new EmployeeId(id);
        const employee = await this.employeeRepositoryPort.findOneById(employeeId);

        if( !employee ) throw ManagerError.notFound("Empleado no existe");
        
        const command = new UpdateEmployeeCommand(
            employeeId,
            new EmployeeLastName(lastName),
            new EmployeeFirstName(firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeePhoto(photo),
            new EmployeeNotes(notes),
            new EmployeeCreatedAt(createdAt)
        );
        
        return this.employeeRepositoryPort.update(command)
    }
}
