import { Tag } from 'antd';

const colorMap: Record<string, string> = {
  active: 'green',
  open: 'blue',
  closed: 'default',
  pending: 'orange',
  present: 'green',
  absent: 'red',
  late: 'gold',
  graduated: 'cyan',
  withdrawn: 'default',
  paid: 'green',
  unpaid: 'red',
};

interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const color = colorMap[status.toLowerCase()] || 'default';
  return <Tag color={color}>{status.replace(/_/g, ' ')}</Tag>;
}
