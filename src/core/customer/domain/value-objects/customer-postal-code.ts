import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerPostalCode {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Codigo postal es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Codigo postal es muy corto");
    }
}
