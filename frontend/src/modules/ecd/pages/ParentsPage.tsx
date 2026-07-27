import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function ParentsPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.parentsTitle')}
      subtitle={t('ecd.parentsSubtitle')}
      queryKey="ecd-parents"
      fetchFn={ecdApi.parents.list}
      createFn={ecdApi.parents.create}
      columns={[
        { title: t('fields.name'), dataIndex: 'full_name', key: 'full_name' },
        { title: t('fields.phone'), dataIndex: 'phone', key: 'phone' },
        { title: t('fields.relationship'), dataIndex: 'relationship', key: 'relationship' },
        { title: t('fields.nida'), dataIndex: 'nida_number', key: 'nida_number' },
      ]}
      formFields={[
        { name: 'full_name', label: t('fields.fullName'), type: 'text', required: true },
        { name: 'phone', label: t('fields.phone'), type: 'text', required: true },
        {
          name: 'relationship',
          label: t('fields.relationship'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.mother'), value: 'mother' },
            { label: t('fields.father'), value: 'father' },
            { label: t('fields.guardian'), value: 'guardian' },
          ],
        },
        { name: 'nida_number', label: t('fields.nidaNumber'), type: 'text' },
      ]}
    />
  );
}
