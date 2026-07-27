import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Modal, Form, Input, Select, DatePicker, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import FilterBar from '../../components/FilterBar';
import StatusBadge from '../../components/StatusBadge';
import dayjs from 'dayjs';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'number' | 'textarea';
  required?: boolean;
  options?: { label: string; value: string }[];
}

interface ResourcePageProps<T extends object> {
  title: string;
  subtitle: string;
  queryKey: string;
  fetchFn: (params?: Record<string, string>) => Promise<{ data: T[]; meta?: { total: number } }>;
  createFn: (data: object) => Promise<T>;
  columns: ColumnsType<T>;
  formFields: FormField[];
}

export default function ResourcePage<T extends object>({
  title,
  subtitle,
  queryKey,
  fetchFn,
  createFn,
  columns,
  formFields,
}: ResourcePageProps<T>) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: [queryKey, search],
    queryFn: () => fetchFn(search ? { search } : undefined),
  });

  const mutation = useMutation({
    mutationFn: createFn,
    onSuccess: () => {
      message.success(t('common.saved'));
      queryClient.invalidateQueries({ queryKey: [queryKey] });
      setModalOpen(false);
      form.resetFields();
    },
    onError: () => message.error(t('common.saveFailed')),
  });

  const onFinish = (values: Record<string, unknown>) => {
    const payload = { ...values };
    formFields.forEach((f) => {
      if (f.type === 'date' && payload[f.name]) {
        payload[f.name] = dayjs(payload[f.name] as string).format('YYYY-MM-DD');
      }
    });
    mutation.mutate(payload);
  };

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        action={
          <Button type="primary" onClick={() => setModalOpen(true)}>
            {t('common.addNew')}
          </Button>
        }
      />
      <FilterBar searchPlaceholder={`${t('common.search')}`} onSearch={setSearch} />
      <DataTable
        rowKey="id"
        columns={columns}
        dataSource={data?.data ?? []}
        loading={isLoading}
        pagination={{ total: data?.meta?.total }}
      />
      <Modal
        title={`${t('common.addNew')} — ${title}`}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          {formFields.map((field) => (
            <Form.Item
              key={field.name}
              name={field.name}
              label={field.label}
              rules={field.required ? [{ required: true }] : []}
            >
              {field.type === 'select' ? (
                <Select options={field.options} />
              ) : field.type === 'date' ? (
                <DatePicker style={{ width: '100%' }} />
              ) : field.type === 'number' ? (
                <InputNumber style={{ width: '100%' }} />
              ) : field.type === 'textarea' ? (
                <Input.TextArea rows={3} />
              ) : (
                <Input />
              )}
            </Form.Item>
          ))}
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={mutation.isPending} block>
              {t('common.save')}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export { StatusBadge };
