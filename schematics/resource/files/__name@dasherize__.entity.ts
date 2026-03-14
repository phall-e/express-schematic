import { BaseEntity } from "@database/entities/base.entity";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
    schema: 'admin',
    name: '<%= dasherize(name) %>',
})
export class <%= classify(name) %>Entity extends BaseEntity {
    @PrimaryGeneratedColumn({
        name: 'id',
    })
    id: number;

<% fields.forEach(function(field){ %>
    @Column({
        name: '<%= field %>',
        type: 'varchar',
        length: 160,
        nullable: false,
    })
    <%= camelize(field) %>: string;
<% }) %>

    constructor(partial?: Partial<<%= classify(name) %>Entity>) {
        super();
        Object.assign(this, partial);
    }
}