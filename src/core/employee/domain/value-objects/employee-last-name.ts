import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class EmployeeLastName {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Apellido es requerido");
        if( this.value.length < 2 ) throw ManagerError.badRequest("Apellido es muy corto");
    }
}
