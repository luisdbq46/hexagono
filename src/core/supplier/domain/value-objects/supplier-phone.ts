import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierPhone {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Telefono es requerido");
        if( this.value.length < 7 ) throw ManagerError.badRequest("Telefono es muy corto");
    }
}
