import { useTranslation } from 'react-i18next';
import ResourcePage, { StatusBadge } from '../../shared/ResourcePage';
import { ecdApi } from '../../../api/ecd';

export default function ChildrenPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('ecd.childrenTitle')}
      subtitle={t('ecd.childrenSubtitle')}
      queryKey="ecd-children"
      fetchFn={ecdApi.children.list}
      createFn={ecdApi.children.create}
      columns={[
        { title: t('fields.regNo'), dataIndex: 'registration_number', key: 'registration_number' },
        { title: t('fields.name'), dataIndex: 'full_name', key: 'full_name' },
        { title: t('fields.dob'), dataIndex: 'date_of_birth', key: 'date_of_birth' },
        { title: t('fields.gender'), dataIndex: 'gender', key: 'gender' },
        { title: t('fields.admission'), dataIndex: 'admission_date', key: 'admission_date' },
        {
          title: t('fields.status'),
          dataIndex: 'status',
          key: 'status',
          render: (s: string) => <StatusBadge status={s} />,
        },
      ]}
      formFields={[
        { name: 'full_name', label: t('fields.fullName'), type: 'text', required: true },
        { name: 'date_of_birth', label: t('fields.dateOfBirth'), type: 'date', required: true },
        {
          name: 'gender',
          label: t('fields.gender'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.male'), value: 'male' },
            { label: t('fields.female'), value: 'female' },
          ],
        },
        { name: 'admission_date', label: t('fields.admissionDate'), type: 'date', required: true },
      ]}
    />
  );
}
