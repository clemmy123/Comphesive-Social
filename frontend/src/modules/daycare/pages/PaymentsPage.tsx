import { useTranslation } from 'react-i18next';
import ResourcePage, { StatusBadge } from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function PaymentsPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.paymentsTitle')}
      subtitle={t('daycare.paymentsSubtitle')}
      queryKey="daycare-payments"
      fetchFn={daycareApi.payments.list}
      createFn={daycareApi.payments.create}
      columns={[
        { title: t('fields.date'), dataIndex: 'payment_date', key: 'payment_date' },
        {
          title: t('fields.amount'),
          dataIndex: 'amount',
          key: 'amount',
          render: (v: number) => `TZS ${v?.toLocaleString()}`,
        },
        { title: t('fields.method'), dataIndex: 'method', key: 'method' },
        { title: t('fields.receipt'), dataIndex: 'receipt_number', key: 'receipt_number' },
        {
          title: t('fields.status'),
          dataIndex: 'status',
          key: 'status',
          render: (s: string) => <StatusBadge status={s} />,
        },
      ]}
      formFields={[
        { name: 'admission_id', label: t('fields.admissionId'), type: 'text', required: true },
        { name: 'amount', label: t('fields.amountTzs'), type: 'number', required: true },
        { name: 'payment_date', label: t('fields.paymentDate'), type: 'date', required: true },
        {
          name: 'method',
          label: t('fields.method'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.cash'), value: 'cash' },
            { label: t('fields.mobileMoney'), value: 'mobile_money' },
            { label: t('fields.bank'), value: 'bank' },
          ],
        },
      ]}
    />
  );
}
