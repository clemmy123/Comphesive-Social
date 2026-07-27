interface FormSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function FormSection({ title, children }: FormSectionProps) {
  return (
    <section style={{ marginBottom: 24 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', color: '#0f3d3e', marginBottom: 16, paddingBottom: 8, borderBottom: '1px solid #e0eded' }}>
        {title}
      </h3>
      {children}
    </section>
  );
}
