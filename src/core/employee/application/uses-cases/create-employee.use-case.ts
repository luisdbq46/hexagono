import { CreateEmployeeCommand } from "../../domain/commands/create-employee.command";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeLastName } from "../../domain/value-objects/employee-last-name";
import { EmployeeFirstName } from "../../domain/value-objects/employee-first-name";
import { EmployeeBirthDate } from "../../domain/value-objects/employee-birth-date";
import { EmployeePhoto } from "../../domain/value-objects/employee-photo";
import { EmployeeNotes } from "../../domain/value-objects/employee-notes";
import { EmployeeCreatedAt } from "../../domain/value-objects/employee-created-at";
import { CreateEmployeeRequest } from "../dtos/requests/create-employee.request";


interface UseCase {
    execute(  createEmployeeRequest: CreateEmployeeRequest  ): Promise<void>
}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ){}

    async execute(createEmployeeRequest: CreateEmployeeRequest): Promise<void> {
        const { lastName, firstName, birthDate, photo, notes, createdAt } = createEmployeeRequest;
        
        const command = new CreateEmployeeCommand(
            new EmployeeLastName(lastName),
            new EmployeeFirstName(firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeePhoto(photo),
            new EmployeeNotes(notes),
            new EmployeeCreatedAt(createdAt)
        );
        
        return this.employeeRepositoryPort.save(command)
    }
}
