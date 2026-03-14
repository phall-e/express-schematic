import { Request, Response } from "express";
import { CreateUserRequestDto } from "./dto/create-user-request.dto";
import { UserService } from "./user.service";
import { UpdateUserRequestDto } from "./dto/update-user-request.dto";

export const UserController = {
    async create(request: Request, response: Response) {
        try {
            const dto: CreateUserRequestDto = request.body;

            const result = await UserService.create(dto);

            response.status(201).json({
                status: 2001,
                payload: result,
            });

        } catch (error: any) {
            response.status(400).json({
                status: 400,
                message: error.message,
            });
        }
    },

    async findAll(_request: Request, response: Response) {
        try {
            const result = await UserService.findAll();
            return response.status(200).json({
                status: 200,
                payload: result,
            });
        } catch (error: any) {
            response.status(400).json({
                status: 400,
                message: error.message,
            });
        }
    },

    async findOne(request: Request, response: Response) {
        try { 
            const result = await UserService.findOne(Number(request.params.id));
            return response.status(200).json({
                status: 200,
                payload: result,
            });
        } catch (error: any) {
            response.status(400).json({
                status: 400,
                message: error.message,
            });
        }
    },

    async update(request: Request, response: Response) {
        try {
            const dto: UpdateUserRequestDto = request.body;
            const id = Number(request.params.id);
            const result = await UserService.update(dto, id);
            return response.status(200).json({
                status: 200,
                payload: result,
            });
        } catch (error: any) {
            response.status(400).json({
                status: 400,
                message: error.message,
            });
        }
    },

    async delete(request: Request, response: Response) {
        try {
            const id = Number(request.params.id);
            const result = await UserService.delete(id);
            return response.status(200).json({
                status: 200,
                payload: result,
            });
        } catch (error: any) {
            response.status(400).json({
                status: 400,
                message: error.message,
            });
        }
    }
}