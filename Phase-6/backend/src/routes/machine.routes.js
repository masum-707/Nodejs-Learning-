import Router from "../router/router.js";
import machineController from "../controllers/machine.controller.js";
import bodyParser from "../middleware/bodyParser.js";
import machineValidation from "../middleware/machineValidation.js";
import machineUpdateValidation from "../middleware/machineUpdateValidation.js";

const router = new Router();
router.get("/api/machines/:id", machineController.getMachineById);
router.get("/api/machines", machineController.getAllMachines);
router.post(
  "/api/machines",
  bodyParser,
  machineValidation,
  machineController.createMachine,
);
router.patch(
  "/api/machines/:id",
  bodyParser,
  machineUpdateValidation,
  machineController.updateMachine,
);
router.delete("/api/machines/:id", machineController.deleteMachine);

// router.get("/api/test-error", async (req, res) => {
//   throw new Error("Central error handler test");
// });
export default router;
