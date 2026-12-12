import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierName {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Nombre de proveedor es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Nombre de proveedor es muy corto");
    }
}
