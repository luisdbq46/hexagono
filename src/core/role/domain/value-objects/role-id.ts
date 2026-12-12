import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class RoleId {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Id de rol es requerido");
        if( this.value.length < 5 ) throw ManagerError.badRequest("Id de rol no valido");
    }
}
