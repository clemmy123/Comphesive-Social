import { useTranslation } from 'react-i18next';
import ResourcePage, { StatusBadge } from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function AttendancePage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.attendanceTitle')}
      subtitle={t('daycare.attendanceSubtitle')}
      queryKey="daycare-attendance"
      fetchFn={daycareApi.attendance.list}
      createFn={daycareApi.attendance.create}
      columns={[
        { title: t('fields.child'), dataIndex: ['admission', 'child_name'], key: 'child' },
        { title: t('fields.date'), dataIndex: 'date', key: 'date' },
        { title: t('fields.checkIn'), dataIndex: 'check_in', key: 'check_in' },
        { title: t('fields.checkOut'), dataIndex: 'check_out', key: 'check_out' },
        {
          title: t('fields.status'),
          dataIndex: 'status',
          key: 'status',
          render: (s: string) => <StatusBadge status={s} />,
        },
      ]}
      formFields={[
        { name: 'admission_id', label: t('fields.admissionId'), type: 'text', required: true },
        { name: 'date', label: t('fields.date'), type: 'date', required: true },
        { name: 'check_in', label: t('fields.checkInTime'), type: 'text' },
        {
          name: 'status',
          label: t('fields.status'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.present'), value: 'present' },
            { label: t('fields.absent'), value: 'absent' },
          ],
        },
      ]}
    />
  );
}
