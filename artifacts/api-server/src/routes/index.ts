import { Router } from "express";
import healthRouter from "./health.js";
// import someOtherRouter from "./someOther.js";

const router = Router();

router.use(healthRouter);
// router.use("/some-path", someOtherRouter);

export default router;