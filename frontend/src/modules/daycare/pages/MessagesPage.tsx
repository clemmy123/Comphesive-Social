import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function MessagesPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.messagesTitle')}
      subtitle={t('daycare.messagesSubtitle')}
      queryKey="daycare-messages"
      fetchFn={daycareApi.messages.list}
      createFn={daycareApi.messages.create}
      columns={[
        { title: t('fields.child'), dataIndex: ['admission', 'child_name'], key: 'child' },
        { title: t('fields.message'), dataIndex: 'message', key: 'message', ellipsis: true },
        { title: t('fields.sent'), dataIndex: 'created_at', key: 'created_at' },
      ]}
      formFields={[
        { name: 'admission_id', label: t('fields.admissionId'), type: 'text', required: true },
        { name: 'message', label: t('fields.message'), type: 'textarea', required: true },
      ]}
    />
  );
}
