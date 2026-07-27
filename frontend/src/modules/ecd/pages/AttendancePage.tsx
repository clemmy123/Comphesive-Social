import { useTranslation } from 'react-i18next';
import ResourcePage, { StatusBadge } from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function AttendancePage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.attendanceTitle')}
      subtitle={t('ecd.attendanceSubtitle')}
      queryKey="ecd-attendance"
      fetchFn={ecdApi.attendance.list}
      createFn={ecdApi.attendance.create}
      columns={[
        { title: t('fields.child'), dataIndex: ['child', 'full_name'], key: 'child' },
        { title: t('fields.date'), dataIndex: 'date', key: 'date' },
        {
          title: t('fields.status'),
          dataIndex: 'status',
          key: 'status',
          render: (s: string) => <StatusBadge status={s} />,
        },
      ]}
      formFields={[
        { name: 'ecd_child_id', label: t('fields.childId'), type: 'text', required: true },
        { name: 'date', label: t('fields.date'), type: 'date', required: true },
        {
          name: 'status',
          label: t('fields.status'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.present'), value: 'present' },
            { label: t('fields.absent'), value: 'absent' },
            { label: t('fields.late'), value: 'late' },
          ],
        },
      ]}
    />
  );
}
