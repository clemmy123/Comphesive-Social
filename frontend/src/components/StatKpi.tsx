interface StatKpiProps {
  label: string;
  value: string | number;
  trend?: string;
  variant?: 1 | 2 | 3 | 4;
}

const gradients: Record<number, string> = {
  1: 'linear-gradient(135deg, #0b6e6e, #2a9d8f)',
  2: 'linear-gradient(135deg, #3d8ea5, #0b6e6e)',
  3: 'linear-gradient(135deg, #e07a5f, #e8b86d)',
  4: 'linear-gradient(135deg, #52796f, #2a9d8f)',
};

export default function StatKpi({ label, value, trend, variant = 1 }: StatKpiProps) {
  return (
    <div
      style={{
        padding: '1.25rem 1.35rem',
        borderRadius: 10,
        background: gradients[variant],
        color: '#fafcfb',
        minHeight: 110,
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          opacity: 0.9,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2rem',
          fontWeight: 700,
          marginTop: 6,
        }}
      >
        {value}
      </div>
      {trend && (
        <div style={{ fontSize: '0.875rem', marginTop: 4, opacity: 0.92 }}>{trend}</div>
      )}
    </div>
  );
}
