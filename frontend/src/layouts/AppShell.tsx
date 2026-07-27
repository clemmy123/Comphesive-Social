import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import LanguageSwitcher from '../components/LanguageSwitcher';
import UserProfileMenu from '../components/UserProfileMenu';
import styles from './AppShell.module.css';

const { Header, Content } = Layout;

export default function AppShell() {
  return (
    <Layout className={styles.shell}>
      <Sidebar />
      <Layout>
        <Header className={styles.header}>
          <div className={styles.headerRight}>
            <LanguageSwitcher />
            <UserProfileMenu />
          </div>
        </Header>
        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
