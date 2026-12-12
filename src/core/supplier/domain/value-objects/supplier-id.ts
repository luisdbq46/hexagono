import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierId {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Id de proveedor es requerido");
        if( this.value.length < 5 ) throw ManagerError.badRequest("Id de proveedor no valido");
    }
}
