import express, { Application, Request, Response } from 'express';
import 'reflect-metadata';
import apiRouter from './routes/api.router';

const app: Application = express();

app.use(express.json());

app.get('/', (request: Request, response: Response) => {
    response.json({
        message: 'Hello work',
    });
});

const API_PREFIX = process.env.API_PREFIX || "api";
const API_VERSION = process.env.API_VERSION || "v1";

app.use(`/${API_PREFIX}/${API_VERSION}`, apiRouter);

export { app };