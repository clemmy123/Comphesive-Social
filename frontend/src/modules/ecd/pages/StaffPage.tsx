import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function StaffPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.staffTitle')}
      subtitle={t('ecd.staffSubtitle')}
      queryKey="ecd-staff"
      fetchFn={ecdApi.staff.list}
      createFn={ecdApi.staff.create}
      columns={[
        { title: t('fields.name'), dataIndex: 'full_name', key: 'full_name' },
        { title: t('fields.role'), dataIndex: 'role', key: 'role' },
        { title: t('fields.phone'), dataIndex: 'phone', key: 'phone' },
        { title: t('fields.center'), dataIndex: ['center', 'name'], key: 'center' },
      ]}
      formFields={[
        { name: 'full_name', label: t('fields.fullName'), type: 'text', required: true },
        {
          name: 'role',
          label: t('fields.role'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.teacher'), value: 'teacher' },
            { label: t('fields.caregiver'), value: 'caregiver' },
            { label: t('fields.coordinator'), value: 'coordinator' },
          ],
        },
        { name: 'phone', label: t('fields.phone'), type: 'text', required: true },
      ]}
    />
  );
}
