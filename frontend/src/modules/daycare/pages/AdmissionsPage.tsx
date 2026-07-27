import { useTranslation } from 'react-i18next';
import ResourcePage, { StatusBadge } from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function AdmissionsPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.admissionsTitle')}
      subtitle={t('daycare.admissionsSubtitle')}
      queryKey="daycare-admissions"
      fetchFn={daycareApi.admissions.list}
      createFn={daycareApi.admissions.create}
      columns={[
        { title: t('fields.childName'), dataIndex: 'child_name', key: 'child_name' },
        { title: t('fields.admissionDate'), dataIndex: 'admission_date', key: 'admission_date' },
        { title: t('fields.center'), dataIndex: ['center', 'name'], key: 'center' },
        {
          title: t('fields.status'),
          dataIndex: 'status',
          key: 'status',
          render: (s: string) => <StatusBadge status={s} />,
        },
      ]}
      formFields={[
        { name: 'child_name', label: t('fields.childName'), type: 'text', required: true },
        { name: 'admission_date', label: t('fields.admissionDate'), type: 'date', required: true },
      ]}
    />
  );
}
