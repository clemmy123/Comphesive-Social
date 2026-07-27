import { Row, Col, Spin, Table, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import PageHeader from '../../components/PageHeader';
import StatKpi from '../../components/StatKpi';
import { useDashboardStats } from '../../api/dashboard';
import styles from './DashboardPage.module.css';

const PIE_COLORS = ['#0b6e6e', '#e8b86d', '#e07a5f', '#3d8ea5'];
const SERVICE_COLORS = ['#2a9d8f', '#e07a5f', '#52796f'];

export default function DashboardPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useDashboardStats();

  if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '4rem auto' }} />;

  const casesPie = (data?.cases_by_status ?? []).map((item) => ({
    name: t(`dashboard.status.${item.key}`, { defaultValue: item.key }),
    value: item.value,
  }));

  const servicesBar = (data?.services_breakdown ?? []).map((item) => ({
    name: t(`dashboard.service.${item.key}`, { defaultValue: item.key }),
    value: item.value,
  }));

  const genderPie = (data?.gender_breakdown ?? []).map((item) => ({
    name: t(`fields.${item.key}`, { defaultValue: item.key }),
    value: item.value,
  }));

  const trend = data?.monthly_trend ?? [];

  const reportColumns = [
    {
      title: t('dashboard.report.metric'),
      dataIndex: 'metric',
      key: 'metric',
      render: (metric: string) => t(`dashboard.metrics.${metric}`, { defaultValue: metric }),
    },
    {
      title: t('dashboard.report.value'),
      dataIndex: 'value',
      key: 'value',
      render: (value: number, row: { metric: string }) =>
        row.metric === 'attendance_rate' ? `${value}%` : value,
    },
    {
      title: t('dashboard.report.share'),
      dataIndex: 'share',
      key: 'share',
      render: (share: number) => `${share}%`,
    },
    {
      title: t('dashboard.report.insight'),
      dataIndex: 'insight',
      key: 'insight',
      render: (insight: string) => t(`dashboard.insights.${insight}`, { defaultValue: insight }),
    },
  ];

  return (
    <div className={styles.page}>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.subtitle')} />

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi
            label={t('dashboard.beneficiaries')}
            value={data?.total_beneficiaries ?? 0}
            variant={1}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('dashboard.activeCases')} value={data?.active_cases ?? 0} variant={2} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('dashboard.pendingCases')} value={data?.pending_cases ?? 0} variant={3} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('dashboard.closedCases')} value={data?.closed_cases ?? 0} variant={4} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('dashboard.ecdChildren')} value={data?.ecd_children ?? 0} variant={1} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi
            label={t('dashboard.daycareAdmissions')}
            value={data?.daycare_admissions ?? 0}
            variant={2}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi
            label={t('dashboard.attendanceRate')}
            value={`${data?.attendance_rate ?? 0}%`}
            variant={3}
          />
        </Col>
      </Row>

      <Typography.Title level={4} className={styles.sectionTitle}>
        {t('dashboard.analyticsTitle')}
      </Typography.Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <div className={styles.chartPanel}>
            <h3>{t('dashboard.casesByStatus')}</h3>
            <div className={styles.chartBox}>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={casesPie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>
                    {casesPie.map((_, index) => (
                      <Cell key={`case-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <div className={styles.chartPanel}>
            <h3>{t('dashboard.servicesBreakdown')}</h3>
            <div className={styles.chartBox}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={servicesBar}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d7e5e5" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {servicesBar.map((_, index) => (
                      <Cell key={`svc-${index}`} fill={SERVICE_COLORS[index % SERVICE_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <div className={styles.chartPanel}>
            <h3>{t('dashboard.monthlyTrend')}</h3>
            <div className={styles.chartBox}>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d7e5e5" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="cases" name={t('dashboard.series.cases')} stroke="#0b6e6e" strokeWidth={2} />
                  <Line type="monotone" dataKey="ecd" name={t('dashboard.series.ecd')} stroke="#2a9d8f" strokeWidth={2} />
                  <Line type="monotone" dataKey="daycare" name={t('dashboard.series.daycare')} stroke="#e07a5f" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <div className={styles.chartPanel}>
            <h3>{t('dashboard.genderBreakdown')}</h3>
            <div className={styles.chartBox}>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={genderPie.length ? genderPie : [{ name: '—', value: 1 }]} dataKey="value" nameKey="name" outerRadius={95}>
                    {(genderPie.length ? genderPie : [{ name: '—' }]).map((_, index) => (
                      <Cell key={`gender-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>
      </Row>

      <Typography.Title level={4} className={styles.sectionTitle}>
        {t('dashboard.reportTitle')}
      </Typography.Title>
      <p className={styles.reportLead}>{t('dashboard.reportLead')}</p>
      <div className={styles.reportPanel}>
        <Table
          rowKey="metric"
          columns={reportColumns}
          dataSource={data?.report_rows ?? []}
          pagination={false}
          size="middle"
        />
      </div>
    </div>
  );
}
