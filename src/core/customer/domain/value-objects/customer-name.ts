import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class CustomerName {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre de cliente es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre de cliente es muy corto");
    }
}
