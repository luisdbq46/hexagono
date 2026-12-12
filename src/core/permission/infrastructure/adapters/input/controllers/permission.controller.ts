import { Request, Response } from "express"
import { CreatePermissionUseCase } from "../../../../application/uses-cases/create-permission.use-case"
import { CreatePermissionRequest } from "../../../../application/dtos/requests/create-permission.request"
import { UpdatePermissionRequest } from "../../../../application/dtos/requests/update-permission.request"
import { UpdatePermissionUseCase } from "../../../../application/uses-cases/update-permission.use-case"
import { DeletePermissionUseCase } from "../../../../application/uses-cases/delete-permission.use-case"
import { FindOnePermissionByIdUseCase } from "../../../../application/uses-cases/find-one-permission-by-id.use-case"
import { FindAllPermissionsUseCase } from "../../../../application/uses-cases/find-all-permissions.use-case"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"

export class PermissionController {

    constructor(
        private readonly createPermissionUseCase: CreatePermissionUseCase,
        private readonly updatePermissionUseCase: UpdatePermissionUseCase,
        private readonly deletePermissionUseCase: DeletePermissionUseCase,
        private readonly findOnePermissionByIdUseCase: FindOnePermissionByIdUseCase,
        private readonly findAllPermissionsUseCase: FindAllPermissionsUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createPermissionRequest] = CreatePermissionRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.createPermissionUseCase.execute(createPermissionRequest!)
            .then((permission) => res.status(201).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updatePermissionRequest] = UpdatePermissionRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.updatePermissionUseCase.execute(updatePermissionRequest!)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        //* Use Case
        this.deletePermissionUseCase.execute(req.params.id as string)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        //* Use Case
        this.findOnePermissionByIdUseCase.execute(req.params.id as string)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAllPermissions = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.findAllPermissionsUseCase.execute(paginationRequest!)
            .then((permission) => res.status(200).json(permission))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
