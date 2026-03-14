import dotenv from 'dotenv';
import { AppDataSource } from "./database/data-source";
import { app } from "./app";
dotenv.config();

async function bootstrap() {
    await AppDataSource.initialize();
    console.log('Database initialized');
    app.listen(process.env.API_PORT, () => {
        console.log(`Service is running on port ${process.env.API_PORT}`);
    });
}

bootstrap().catch((e) => {
    console.log('Failed to start', e);
    process.exit();
})