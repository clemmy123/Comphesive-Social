import { Card, Col, Row, Statistic, Spin, Typography } from 'antd';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/PageHeader';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setUser } from '../../store/authSlice';
import { authApi } from '../../api/auth';
import { useDashboardStats } from '../../api/dashboard';
import styles from './ProfilePages.module.css';

export default function ProfileOverviewPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const { data, isLoading } = useDashboardStats();

  useEffect(() => {
    void authApi.me().then(({ data: res }) => dispatch(setUser(res.data)));
  }, [dispatch]);

  if (!user || isLoading) {
    return <Spin size="large" style={{ display: 'block', margin: '4rem auto' }} />;
  }

  const roleLabel = user.roles?.[0]
    ? t(`profile.roles.${user.roles[0]}`, { defaultValue: user.roles[0].replace(/_/g, ' ') })
    : t('profile.user');

  return (
    <div>
      <PageHeader title={t('profile.generalProfile')} subtitle={t('profile.generalProfileSubtitle')} />

      <div className={styles.heroCard}>
        <Typography.Title level={3} style={{ color: '#fafcfb', margin: 0, fontFamily: 'var(--font-display)' }}>
          {user.name}
        </Typography.Title>
        <Typography.Paragraph style={{ color: 'rgba(250,252,251,0.9)', marginBottom: 0 }}>
          {user.email} · {roleLabel}
        </Typography.Paragraph>
        <Typography.Paragraph style={{ color: 'rgba(250,252,251,0.85)', marginTop: 12, marginBottom: 0 }}>
          {t('profile.generalBio')}
        </Typography.Paragraph>
      </div>

      <Typography.Title level={4} className={styles.sectionTitle}>
        {t('profile.accessSummary')}
      </Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card className={styles.statCard}>
            <Statistic title={t('dashboard.beneficiaries')} value={data?.total_beneficiaries ?? 0} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card className={styles.statCard}>
            <Statistic title={t('dashboard.activeCases')} value={data?.active_cases ?? 0} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card className={styles.statCard}>
            <Statistic title={t('dashboard.ecdChildren')} value={data?.ecd_children ?? 0} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
