import { TableColumnOptions } from "typeorm";

export const commonFields: TableColumnOptions[] = [
    {
        name: 'created_at',
        type: 'timestamp',
        isNullable: false,
        default: 'now()',
    },
    {
        name: 'updated_at',
        type: 'timestamp',
        isNullable: false,
        default: 'now()',
    },
    {
        name: 'deleted_at',
        type: 'timestamp',
        isNullable: true,
        default: null,
    },
]