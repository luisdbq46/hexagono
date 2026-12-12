import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class SupplierCountry {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Pais es requerido");
        if( this.value.length < 2 ) throw ManagerError.badRequest("Pais es muy corto");
    }
}
