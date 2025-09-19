// types/TableType.ts
export interface Column<T> {
  key: keyof T; // 👈 ensures the key exists on T
  label: string;
  render?: (row: T) => React.ReactNode;
}

export interface CustomTableProps<T> {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  tableTitle?: string;
}
