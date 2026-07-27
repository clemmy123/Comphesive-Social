import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function GrowthPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.growthTitle')}
      subtitle={t('ecd.growthSubtitle')}
      queryKey="ecd-growth"
      fetchFn={ecdApi.growth.list}
      createFn={ecdApi.growth.create}
      columns={[
        { title: t('fields.child'), dataIndex: ['child', 'full_name'], key: 'child' },
        { title: t('fields.date'), dataIndex: 'recorded_at', key: 'recorded_at' },
        { title: t('fields.weight'), dataIndex: 'weight_kg', key: 'weight_kg' },
        { title: t('fields.height'), dataIndex: 'height_cm', key: 'height_cm' },
        { title: t('fields.muac'), dataIndex: 'muac_cm', key: 'muac_cm' },
      ]}
      formFields={[
        { name: 'ecd_child_id', label: t('fields.childId'), type: 'text', required: true },
        { name: 'recorded_at', label: t('fields.date'), type: 'date', required: true },
        { name: 'weight_kg', label: t('fields.weight'), type: 'number', required: true },
        { name: 'height_cm', label: t('fields.height'), type: 'number', required: true },
        { name: 'muac_cm', label: t('fields.muac'), type: 'number' },
      ]}
    />
  );
}
