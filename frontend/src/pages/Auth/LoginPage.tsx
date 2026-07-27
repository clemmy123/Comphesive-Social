import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Form, Input, Button, Alert } from 'antd';
import {
  ArrowRightOutlined,
  BarChartOutlined,
  CustomerServiceOutlined,
  LockOutlined,
  MailOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from '../../store/authSlice';
import { authApi } from '../../api/auth';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from &&
    (location.state as { from: string }).from.startsWith('/app')
      ? (location.state as { from: string }).from
      : '/app/dashboard';

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await authApi.login(values.email, values.password);
      dispatch(setCredentials({ token: data.data.token, user: data.data.user }));
      navigate(redirectTo);
    } catch {
      setError(t('login.invalidCredentials'));
    } finally {
      setLoading(false);
    }
  };

  const featureCards = [
    {
      icon: <CustomerServiceOutlined />,
      title: t('login.featureSupportTitle'),
      slot: 0,
    },
    {
      icon: <MessageOutlined />,
      title: t('login.featureCasesTitle'),
      slot: 1,
    },
    {
      icon: <BarChartOutlined />,
      title: t('login.featureReportsTitle'),
      slot: 2,
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.shell}>
        <header className={styles.shellTop}>
          <Link to="/" className={styles.backHome}>
            {t('common.backHome')}
          </Link>
          <LanguageSwitcher />
        </header>

        <div className={styles.shellMain}>
        <section className={styles.showcase}>
          <div className={styles.showcaseGlow} aria-hidden="true" />

          <div className={styles.showcaseBody}>
            <div className={styles.orbitZone}>
              <div className={styles.orbitRing} aria-hidden="true" />
              <div className={styles.orbitRingInner} aria-hidden="true" />

              <div className={styles.cswisCore}>
                <p className={styles.cswisMark}>CSWIS</p>
                <p className={styles.cswisCaption}>{t('login.cswisCaption')}</p>
              </div>

              <div className={styles.orbitCards}>
                {featureCards.map((feature) => (
                  <div
                    key={feature.title}
                    className={styles.orbitSlot}
                    style={{ ['--slot' as string]: feature.slot }}
                  >
                    <article className={styles.featureCard}>
                      <span className={styles.featureIcon}>{feature.icon}</span>
                      <h3>{feature.title}</h3>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <p className={styles.heroSubtitle}>{t('login.heroSubtitle')}</p>

            <div className={styles.poweredBadge}>{t('login.poweredBy')}</div>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.formWrap}>
            <p className={styles.subtitle}>{t('login.subtitle')}</p>
            {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}

            <Form layout="vertical" onFinish={onFinish} size="large">
              <Form.Item
                name="email"
                label={t('login.email')}
                rules={[{ required: true, type: 'email', message: t('login.emailRequired') }]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="admin@ustawi.go.tz"
                  className={styles.input}
                />
              </Form.Item>
              <Form.Item
                name="password"
                label={t('login.password')}
                rules={[{ required: true, message: t('login.passwordRequired') }]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder={t('login.password')}
                  className={styles.input}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block className={styles.submitBtn}>
                  <span>{t('common.signIn')}</span>
                  <ArrowRightOutlined />
                </Button>
              </Form.Item>
            </Form>

            <p className={styles.helper}>{t('login.poweredBy')}</p>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
