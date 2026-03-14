import { Router } from "express";
import { UserController } from "./user.controller";

const userRouter = Router();

userRouter.post('/', UserController.create);
userRouter.get('/', UserController.findAll);
userRouter.get('/:id', UserController.findOne);
userRouter.put('/:id', UserController.update);
userRouter.delete('/:id', UserController.delete);

export default userRouter;