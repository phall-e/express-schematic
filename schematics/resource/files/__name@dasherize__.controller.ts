import { Request, Response } from "express";
import { Create<%= classify(name) %>RequestDto } from "./dto/create-<%= dasherize(name) %>-request.dto";
import { <%= classify(name) %>Service } from "./<%= dasherize(name) %>.service";
import { Update<%= classify(name) %>RequestDto } from "./dto/update-<%= dasherize(name) %>-request.dto";

export const <%= classify(name) %>Controller = {
    async create(request: Request, response: Response) {
        try {
            const dto: Create<%= classify(name) %>RequestDto = request.body;

            const result = await <%= classify(name) %>Service.create(dto);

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
            const result = await <%= classify(name) %>Service.findAll();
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
            const result = await <%= classify(name) %>Service.findOne(Number(request.params.id));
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
            const dto: Update<%= classify(name) %>RequestDto = request.body;
            const id = Number(request.params.id);
            const result = await <%= classify(name) %>Service.update(dto, id);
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
            const result = await <%= classify(name) %>Service.delete(id);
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