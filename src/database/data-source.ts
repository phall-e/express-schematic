import 'reflect-metadata';
import dotenv from 'dotenv';
import { DataSource, type DataSourceOptions } from 'typeorm';
import type { SeederOptions } from 'typeorm-extension';
import path from 'path';
import { fileURLToPath } from 'url';
dotenv.config();

// recreate __dirname for ESM
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

const options: DataSourceOptions & SeederOptions = {
    type: 'postgres',
    host: process.env.TYPEORM_HOST,
    port: Number(process.env.TYPEORM_PORT),
    username: process.env.TYPEORM_USERNAME,
    password: process.env.TYPEORM_PASSWORD,
    database: process.env.TYPEORM_DATABASE,
    synchronize: false,
    logging: true,
    entities: ['src/modules/**/*.entity{.ts,.js}'],
    migrations: ['src/database/migrations/**/*{.ts,.js}'],
    seeds: ['src/database/seeds/**/*.ts'],
};

export const AppDataSource = new DataSource(options);