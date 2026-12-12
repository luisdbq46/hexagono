import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierContactName {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre de contacto es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre de contacto es muy corto");
    }
}
