import { ManagerError } from "../../../../common/domain/errors/manager.error";

export class PermissionDescription {
    public readonly value: string;

    constructor(
        value: string
    ){
        this.value = value;
        this.validate();
    }

    private validate(){
        if( !this.value ) throw ManagerError.badRequest("Descripcion de permiso es requerido");
        if( this.value.length < 3 ) throw ManagerError.badRequest("Descripcion de permiso es muy corto");
    }
}
