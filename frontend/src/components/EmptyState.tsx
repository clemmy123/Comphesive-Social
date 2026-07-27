import { Empty } from 'antd';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({ title = 'No data', description = 'Get started by adding a new record.' }: EmptyStateProps) {
  return <Empty description={<><strong>{title}</strong><br />{description}</>} />;
}
