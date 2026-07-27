import { Table } from 'antd';
import type { TableProps } from 'antd';

interface DataTableProps<T> extends TableProps<T> {
  loading?: boolean;
}

export default function DataTable<T extends object>({ loading, ...props }: DataTableProps<T>) {
  return (
    <Table
      {...props}
      loading={loading}
      pagination={{
        showSizeChanger: true,
        showTotal: (total) => `${total} records`,
        pageSize: 15,
        ...props.pagination,
      }}
      scroll={{ x: 'max-content' }}
    />
  );
}
