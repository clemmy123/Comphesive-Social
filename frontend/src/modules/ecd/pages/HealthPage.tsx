import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function HealthPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.healthTitle')}
      subtitle={t('ecd.healthSubtitle')}
      queryKey="ecd-health"
      fetchFn={ecdApi.health.list}
      createFn={ecdApi.health.create}
      columns={[
        { title: t('fields.child'), dataIndex: ['child', 'full_name'], key: 'child' },
        { title: t('fields.date'), dataIndex: 'record_date', key: 'record_date' },
        { title: t('fields.condition'), dataIndex: 'condition', key: 'condition' },
        { title: t('fields.treatment'), dataIndex: 'treatment', key: 'treatment' },
      ]}
      formFields={[
        { name: 'ecd_child_id', label: t('fields.childId'), type: 'text', required: true },
        { name: 'record_date', label: t('fields.date'), type: 'date', required: true },
        { name: 'condition', label: t('fields.condition'), type: 'text', required: true },
        { name: 'treatment', label: t('fields.treatment'), type: 'textarea' },
        { name: 'referral', label: t('fields.referral'), type: 'text' },
      ]}
    />
  );
}
