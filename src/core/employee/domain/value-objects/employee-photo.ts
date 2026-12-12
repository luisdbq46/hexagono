import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeePhoto {
    public readonly value: string;

    constructor(
        value: string = ""
    ){
        this.value = value ?? "";
        this.validate();
    }

    private validate(){
        if( typeof this.value !== "string" ) throw ManagerError.badRequest("Foto de empleado debe ser un texto");
    }
}
