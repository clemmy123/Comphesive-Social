import { Input, Select, DatePicker, Space } from 'antd';

interface FilterBarProps {
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  filters?: Array<{
    key: string;
    placeholder: string;
    options: { label: string; value: string }[];
    onChange: (value: string) => void;
  }>;
}

export default function FilterBar({ searchPlaceholder = 'Search...', onSearch, filters = [] }: FilterBarProps) {
  return (
    <Space wrap style={{ marginBottom: 16 }}>
      {onSearch && (
        <Input.Search
          placeholder={searchPlaceholder}
          onSearch={onSearch}
          allowClear
          style={{ width: 240 }}
        />
      )}
      {filters.map((f) => (
        <Select
          key={f.key}
          placeholder={f.placeholder}
          options={f.options}
          onChange={f.onChange}
          allowClear
          style={{ width: 160 }}
        />
      ))}
      <DatePicker.RangePicker />
    </Space>
  );
}
