import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeBirthDate } from "../../../../../domain/value-objects/employee-birth-date";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-created-at";
import { EmployeeFirstName } from "../../../../../domain/value-objects/employee-first-name";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeLastName } from "../../../../../domain/value-objects/employee-last-name";
import { EmployeeNotes } from "../../../../../domain/value-objects/employee-notes";
import { EmployeePhoto } from "../../../../../domain/value-objects/employee-photo";

export class EmployeeMapper {

    static toDomain( data: {[key: string]: any} ): Employee{
        const { id, _id, lastName, firstName, birthDate, photo, notes, createdAt } = data;
        return new Employee(
            new EmployeeId(id || _id),
            new EmployeeLastName(lastName),
            new EmployeeFirstName(firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeePhoto(photo),
            new EmployeeNotes(notes),
            new EmployeeCreatedAt(createdAt),
        )
    }
}
