import { useTranslation } from 'react-i18next';
import ResourcePage from '../../shared/ResourcePage';
import { daycareApi } from '../../../api/daycare';

export default function MealsPage() {
  const { t } = useTranslation();

  return (
    <ResourcePage
      title={t('daycare.mealsTitle')}
      subtitle={t('daycare.mealsSubtitle')}
      queryKey="daycare-meals"
      fetchFn={daycareApi.meals.list}
      createFn={daycareApi.meals.create}
      columns={[
        { title: t('fields.date'), dataIndex: 'meal_date', key: 'meal_date' },
        { title: t('fields.type'), dataIndex: 'meal_type', key: 'meal_type' },
        { title: t('fields.menu'), dataIndex: 'menu', key: 'menu' },
        {
          title: t('fields.consumed'),
          dataIndex: 'consumed',
          key: 'consumed',
          render: (v: boolean) => (v ? t('fields.yes') : t('fields.no')),
        },
      ]}
      formFields={[
        { name: 'meal_date', label: t('fields.date'), type: 'date', required: true },
        {
          name: 'meal_type',
          label: t('fields.mealType'),
          type: 'select',
          required: true,
          options: [
            { label: t('fields.breakfast'), value: 'breakfast' },
            { label: t('fields.lunch'), value: 'lunch' },
            { label: t('fields.snack'), value: 'snack' },
          ],
        },
        { name: 'menu', label: t('fields.menu'), type: 'text', required: true },
      ]}
    />
  );
}
