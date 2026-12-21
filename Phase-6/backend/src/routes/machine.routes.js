import Router from "../router/router.js";
import machineController from "../controllers/machine.controller.js";

const router = new Router();
router.get("/api/machines/:id", machineController.getMachineById);
export default router;
