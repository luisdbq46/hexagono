import { Router } from "express"
import { PermissionController } from "../controllers/permission.controller";

export class PermissionRoute {
    constructor(
        private readonly permissionController: PermissionController
    ) { }

    get router() {
        const router = Router();

        router.post("/", this.permissionController.create);
        router.put("/", this.permissionController.update);
        router.delete("/:id", this.permissionController.delete);
        router.get("/:id", this.permissionController.findOneById);
        router.get("/", this.permissionController.findAllPermissions);

        return router;
    }
}
