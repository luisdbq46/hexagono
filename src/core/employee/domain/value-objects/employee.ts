import { EmployeeId } from "./employee-id";
import { EmployeeLastName } from "./employee-last-name";
import { EmployeeFirstName } from "./employee-first-name";
import { EmployeeBirthDate } from "./employee-birth-date";
import { EmployeePhoto } from "./employee-photo";
import { EmployeeNotes } from "./employee-notes";
import { EmployeeCreatedAt } from "./employee-created-at";

export class Employee {

    public id: EmployeeId;
    public lastName: EmployeeLastName;
    public firstName: EmployeeFirstName;
    public birthDate: EmployeeBirthDate;
    public photo: EmployeePhoto;
    public notes: EmployeeNotes;
    public createdAt: EmployeeCreatedAt;

    constructor(
        id: EmployeeId,
        lastName: EmployeeLastName,
        firstName: EmployeeFirstName,
        birthDate: EmployeeBirthDate,
        photo: EmployeePhoto,
        notes: EmployeeNotes,
        createdAt: EmployeeCreatedAt,
    ) {
        this.id = id;
        this.lastName = lastName;
        this.firstName = firstName;
        this.birthDate = birthDate;
        this.photo = photo;
        this.notes = notes;
        this.createdAt = createdAt;
    }

    public mapToPrimitive() {
        return {
            id: this.id.value,
            lastName: this.lastName.value,
            firstName: this.firstName.value,
            birthDate: this.birthDate.value,
            photo: this.photo.value,
            notes: this.notes.value,
            createdAt: this.createdAt.value,
        }
    }

}
