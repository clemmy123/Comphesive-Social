import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  DashboardOutlined,
  AppstoreOutlined,
  TeamOutlined,
  CalendarOutlined,
  FileTextOutlined,
  HomeOutlined,
  CoffeeOutlined,
  DollarOutlined,
  MessageOutlined,
} from '@ant-design/icons';
import BrandMark from './BrandMark';
import styles from './Sidebar.module.css';

const { Sider } = Layout;

export default function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();

  const menuItems = [
    {
      key: '/app/dashboard',
      icon: <DashboardOutlined />,
      label: <Link to="/app/dashboard">{t('nav.dashboard')}</Link>,
    },
    {
      key: '/app/modules',
      icon: <AppstoreOutlined />,
      label: <Link to="/app/modules">{t('nav.modules')}</Link>,
    },
    {
      key: 'ecd',
      icon: <TeamOutlined />,
      label: t('nav.ecd'),
      children: [
        { key: '/app/ecd/children', label: <Link to="/app/ecd/children">{t('nav.children')}</Link> },
        { key: '/app/ecd/parents', label: <Link to="/app/ecd/parents">{t('nav.parents')}</Link> },
        { key: '/app/ecd/growth', label: <Link to="/app/ecd/growth">{t('nav.growth')}</Link> },
        { key: '/app/ecd/attendance', label: <Link to="/app/ecd/attendance">{t('nav.attendance')}</Link> },
        { key: '/app/ecd/health', label: <Link to="/app/ecd/health">{t('nav.health')}</Link> },
        { key: '/app/ecd/staff', label: <Link to="/app/ecd/staff">{t('nav.staff')}</Link> },
        {
          key: '/app/ecd/reports',
          icon: <FileTextOutlined />,
          label: <Link to="/app/ecd/reports">{t('nav.reports')}</Link>,
        },
      ],
    },
    {
      key: 'daycare',
      icon: <HomeOutlined />,
      label: t('nav.daycare'),
      children: [
        {
          key: '/app/daycare/admissions',
          label: <Link to="/app/daycare/admissions">{t('nav.admissions')}</Link>,
        },
        {
          key: '/app/daycare/attendance',
          icon: <CalendarOutlined />,
          label: <Link to="/app/daycare/attendance">{t('nav.attendance')}</Link>,
        },
        {
          key: '/app/daycare/activities',
          label: <Link to="/app/daycare/activities">{t('nav.activities')}</Link>,
        },
        {
          key: '/app/daycare/meals',
          icon: <CoffeeOutlined />,
          label: <Link to="/app/daycare/meals">{t('nav.meals')}</Link>,
        },
        {
          key: '/app/daycare/payments',
          icon: <DollarOutlined />,
          label: <Link to="/app/daycare/payments">{t('nav.payments')}</Link>,
        },
        {
          key: '/app/daycare/messages',
          icon: <MessageOutlined />,
          label: <Link to="/app/daycare/messages">{t('nav.messages')}</Link>,
        },
      ],
    },
  ];

  return (
    <Sider
      width={260}
      theme="light"
      className={styles.sider}
      breakpoint="lg"
      collapsedWidth={0}
    >
      <div className={styles.brandTop}>
        <Link to="/app/dashboard" className={styles.brandLink}>
          <BrandMark compact />
        </Link>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={['ecd', 'daycare']}
        items={menuItems}
        className={styles.menu}
      />
    </Sider>
  );
}
