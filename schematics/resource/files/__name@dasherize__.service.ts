import { AppDataSource } from "@database/data-source"
import { <%= classify(name) %>Entity } from "./<%= dasherize(name) %>.entity"
import { Create<%= classify(name) %>RequestDto } from "./dto/create-<%= dasherize(name) %>-request.dto";
import { Update<%= classify(name) %>RequestDto } from "./dto/update-<%= dasherize(name) %>-request.dto";

const <%= camelize(name) %>Repository = AppDataSource.getRepository(<%= classify(name) %>Entity);

export const <%= classify(name) %>Service = {
    async create(dto: Create<%= classify(name) %>RequestDto) {

        let entity = await <%= camelize(name) %>Repository.create(dto);
        entity = await <%= camelize(name) %>Repository.save(entity);

        return entity;
    },

    async findAll() {
        const entities = await <%= camelize(name) %>Repository.find();

        return entities;
    },

    async findOne(id: number) {
        const entity = await <%= camelize(name) %>Repository.findOneBy({ id });
        
        if (!entity) throw new Error('Not found');

        return entity;
    },

    async update(dto: Update<%= classify(name) %>RequestDto, id: number) {

        let entity = await <%= camelize(name) %>Repository.findOneBy({ id });

        if (!entity) {
            throw new Error("<%= classify(name) %> not found");
        }

        <%= camelize(name) %>Repository.merge(entity, dto);

        entity = await <%= camelize(name) %>Repository.save(entity);

        return entity;
    },

    async delete(id: number) {
        const entity = await <%= camelize(name) %>Repository.findOneBy({ id });

        if (!entity) throw new Error('<%= classify(name) %> not found');

        await <%= camelize(name) %>Repository.softDelete(id);

        return entity;
    }
}