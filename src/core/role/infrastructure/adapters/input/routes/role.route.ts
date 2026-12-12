import { Router } from "express"
import { RoleController } from "../controllers/role.controller";

export class RoleRoute {
    constructor(
        private readonly roleController: RoleController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.roleController.create);
        router.put("/", this.roleController.update);
        router.delete("/:id", this.roleController.delete);
        router.get("/:id", this.roleController.findOneById);
        router.get("/", this.roleController.findAllRoles);

        return router;
    }
}
