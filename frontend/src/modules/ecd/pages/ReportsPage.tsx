import { useQuery } from '@tanstack/react-query';
import { Row, Col, Spin } from 'antd';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../../components/PageHeader';
import StatKpi from '../../../components/StatKpi';
import api from '../../../api/client';

interface ReportSummary {
  total_children: number;
  active_children: number;
  attendance_rate: number;
  growth_alerts: number;
}

export default function ReportsPage() {
  const { t } = useTranslation();
  const { data, isLoading } = useQuery({
    queryKey: ['ecd-reports'],
    queryFn: async () => {
      const { data: res } = await api.get<{ data: ReportSummary }>('/ecd/reports/summary');
      return res.data;
    },
  });

  if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '4rem auto' }} />;

  return (
    <div>
      <PageHeader title={t('ecd.reportsTitle')} subtitle={t('ecd.reportsSubtitle')} />
      <Row gutter={[32, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('ecd.totalChildren')} value={data?.total_children ?? 0} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('ecd.activeChildren')} value={data?.active_children ?? 0} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('ecd.attendanceRate')} value={`${data?.attendance_rate ?? 0}%`} />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatKpi label={t('ecd.growthAlerts')} value={data?.growth_alerts ?? 0} />
        </Col>
      </Row>
    </div>
  );
}
