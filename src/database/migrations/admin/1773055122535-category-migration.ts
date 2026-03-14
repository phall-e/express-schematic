import { MigrationInterface, QueryRunner, Table } from "typeorm";
import { commonFields } from "../common.fields";

const tableName = 'admin.categories';


export class CategoryMigration1773055122535 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: tableName,
                columns: [
                    {
                        name: 'id',
                        type: 'integer',
                        isGenerated: true,
                        generationStrategy: 'increment',
                        isPrimary: true,
                        isNullable: false,
                    },
                     
                    {
                        name: 'code',
                        type: 'varchar',
                        length: '160',
                        isUnique: true,
                        isNullable: false,
                    },
                     
                    {
                        name: 'nameEn',
                        type: 'varchar',
                        length: '160',
                        isNullable: false,
                    },
                     
                    {
                        name: 'nameKh',
                        type: 'varchar',
                        length: '160',
                        isNullable: false,
                    },
                     
                    {
                        name: 'description',
                        type: 'varchar',
                        length: '160',
                        isNullable: true,
                    },
                    
                    ...commonFields,
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable(tableName);
        if (!table) return;

        await queryRunner.dropTable(tableName, true);
    }

}
