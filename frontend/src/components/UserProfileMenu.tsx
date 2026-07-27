import { useEffect } from 'react';
import { Avatar, Dropdown, Typography } from 'antd';
import type { MenuProps } from 'antd';
import {
  UserOutlined,
  IdcardOutlined,
  LogoutOutlined,
  DownOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout, setUser } from '../store/authSlice';
import { authApi } from '../api/auth';
import styles from './UserProfileMenu.module.css';

export default function UserProfileMenu() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated || user) return;
    void authApi
      .me()
      .then(({ data }) => dispatch(setUser(data.data)))
      .catch(() => {
        /* ignore — token may be invalid */
      });
  }, [dispatch, isAuthenticated, user]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      /* ignore */
    }
    dispatch(logout());
    navigate('/login');
  };

  const items: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: t('profile.userProfile'),
      onClick: () => navigate('/app/profile'),
    },
    {
      key: 'overview',
      icon: <IdcardOutlined />,
      label: t('profile.generalProfile'),
      onClick: () => navigate('/app/profile/overview'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      danger: true,
      label: t('common.signOut'),
      onClick: () => void handleLogout(),
    },
  ];

  const initials = (user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const roleLabel = user?.roles?.[0]
    ? t(`profile.roles.${user.roles[0]}`, { defaultValue: user.roles[0].replace(/_/g, ' ') })
    : t('profile.user');

  return (
    <Dropdown menu={{ items }} placement="bottomRight" trigger={['click']}>
      <button type="button" className={styles.trigger} aria-label={t('profile.menu')}>
        <div className={styles.meta}>
          <Typography.Text className={styles.name} ellipsis>
            {user?.name || t('profile.user')}
          </Typography.Text>
          <Typography.Text className={styles.role} ellipsis>
            {roleLabel}
          </Typography.Text>
        </div>
        <Avatar
          size={36}
          style={{
            background: 'linear-gradient(135deg, #0b6e6e, #2a9d8f)',
            flexShrink: 0,
          }}
        >
          {initials || <UserOutlined />}
        </Avatar>
        <DownOutlined className={styles.chevron} />
      </button>
    </Dropdown>
  );
}
