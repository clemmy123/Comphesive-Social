import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function ActivitiesPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.activitiesTitle')}
      subtitle={t('daycare.activitiesSubtitle')}
      queryKey="daycare-activities"
      fetchFn={daycareApi.activities.list}
      createFn={daycareApi.activities.create}
      columns={[
        { title: t('fields.date'), dataIndex: 'activity_date', key: 'activity_date' },
        { title: t('fields.title'), dataIndex: 'title', key: 'title' },
        { title: t('fields.description'), dataIndex: 'description', key: 'description', ellipsis: true },
      ]}
      formFields={[
        { name: 'activity_date', label: t('fields.date'), type: 'date', required: true },
        { name: 'title', label: t('fields.title'), type: 'text', required: true },
        { name: 'description', label: t('fields.description'), type: 'textarea' },
      ]}
    />
  );
}
