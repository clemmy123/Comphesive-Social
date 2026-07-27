import { Descriptions, Tag, Spin } from 'antd';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/PageHeader';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setUser } from '../../store/authSlice';
import { authApi } from '../../api/auth';
import styles from './ProfilePages.module.css';

export default function ProfilePage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  useEffect(() => {
    void authApi.me().then(({ data }) => dispatch(setUser(data.data)));
  }, [dispatch]);

  if (!user) {
    return <Spin size="large" style={{ display: 'block', margin: '4rem auto' }} />;
  }

  return (
    <div>
      <PageHeader title={t('profile.userProfile')} subtitle={t('profile.userProfileSubtitle')} />
      <div className={styles.panel}>
        <Descriptions bordered column={{ xs: 1, sm: 1, md: 2 }} size="middle">
          <Descriptions.Item label={t('fields.fullName')}>{user.name}</Descriptions.Item>
          <Descriptions.Item label={t('login.email')}>{user.email}</Descriptions.Item>
          <Descriptions.Item label={t('fields.phone')}>{user.phone || '—'}</Descriptions.Item>
          <Descriptions.Item label={t('profile.rolesLabel')}>
            {(user.roles ?? []).length
              ? user.roles.map((role) => (
                  <Tag color="cyan" key={role}>
                    {t(`profile.roles.${role}`, { defaultValue: role.replace(/_/g, ' ') })}
                  </Tag>
                ))
              : '—'}
          </Descriptions.Item>
        </Descriptions>
      </div>
    </div>
  );
}
