import { AppDataSource } from "@database/data-source"
import { UserEntity } from "./user.entity"
import { CreateUserRequestDto } from "./dto/create-user-request.dto";
import { UpdateUserRequestDto } from "./dto/update-user-request.dto";

const userRepository = AppDataSource.getRepository(UserEntity);

export const UserService = {
    async create(dto: CreateUserRequestDto) {
        let entity = await userRepository.findOneBy({
            username: dto.username,
        });
        if (entity) throw new Error('Useranme already exists');
        entity = await userRepository.create(dto);
        entity = await userRepository.save(entity);

        return entity;
    },

    async findAll() {
        const entities = await userRepository.find();

        return entities;
    },

    async findOne(id: number) {
        const entity = await userRepository.findOneBy({ id });
        
        if (!entity) throw new Error('Not found');

        return entity;
    },

    async update(dto: UpdateUserRequestDto, id: number) {

        let entity = await userRepository.findOneBy({ id });

        if (!entity) {
            throw new Error("User not found");
        }

        userRepository.merge(entity, dto);

        entity = await userRepository.save(entity);

        return entity;
    },

    async delete(id: number) {
        const entity = await userRepository.findOneBy({ id });

        if (!entity) throw new Error('User not found');

        await userRepository.softDelete(id);

        return entity;
    }
}