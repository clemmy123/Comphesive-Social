interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, color: '#0f3d3e', margin: 0 }}>
          {title}
        </h1>
        {subtitle && <p style={{ color: '#4a6565', marginTop: 4 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
