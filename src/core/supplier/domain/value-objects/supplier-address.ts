import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierAddress {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Direccion es requerido");
        if( this.value.length < 5 ) throw ManagerError.badRequest("Direccion es muy corto");
    }
}
