export interface Column {
    key: string;
    label: string;
}

export interface CustomTableProps<T> {
    columns: Column[];
    data: T[];
    pageSize?: number;
    tableTitle?: string;
}
