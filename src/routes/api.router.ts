import userRouter from "@modules/admin/users/user.route";
import { Router } from "express";

const apiRouter = Router();

apiRouter.use('/users', userRouter);

export default apiRouter;