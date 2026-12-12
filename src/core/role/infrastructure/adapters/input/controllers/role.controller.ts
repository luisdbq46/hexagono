import { Request, Response } from "express"
import { CreateRoleUseCase } from "../../../../application/uses-cases/create-role.use-case"
import { CreateRoleRequest } from "../../../../application/dtos/requests/create-role.request"
import { UpdateRoleRequest } from "../../../../application/dtos/requests/update-role.request"
import { UpdateRoleUseCase } from "../../../../application/uses-cases/update-role.use-case"
import { DeleteRoleUseCase } from "../../../../application/uses-cases/delete-role.use-case"
import { FindOneRoleByIdUseCase } from "../../../../application/uses-cases/find-one-role-by-id.use-case"
import { FindAllRolesUseCase } from "../../../../application/uses-cases/find-all-roles.use-case"
import { HttpErrorHandler } from "../../../../../../common/infrastructure/adapters/input/handlers/http-error.handler"
import { PaginationRequest } from "../../../../../../common/application/dtos/requests/pagination.request"

export class RoleController {

    constructor(
        private readonly createRoleUseCase: CreateRoleUseCase,
        private readonly updateRoleUseCase: UpdateRoleUseCase,
        private readonly deleteRoleUseCase: DeleteRoleUseCase,
        private readonly findOneRoleByIdUseCase: FindOneRoleByIdUseCase,
        private readonly findAllRolesUseCase: FindAllRolesUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createRoleRequest] = CreateRoleRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.createRoleUseCase.execute(createRoleRequest!)
            .then((role) => res.status(201).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateRoleRequest] = UpdateRoleRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.updateRoleUseCase.execute(updateRoleRequest!)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        //* Use Case
        this.deleteRoleUseCase.execute(req.params.id as string)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findOneById = (req: Request, res: Response) => {

        //* Use Case
        this.findOneRoleByIdUseCase.execute(req.params.id as string)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }

    findAllRoles = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.findAllRolesUseCase.execute(paginationRequest!)
            .then((role) => res.status(200).json(role))
            .catch((err) => this.httpErrorHandler.error(err, res));
    }
}
