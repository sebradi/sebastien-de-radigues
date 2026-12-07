export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="narrow section legal">
      <p className="eyebrow">Informations légales</p>
      <h1 className="h2">{title}</h1>
      <div className="body" style={{ maxWidth: 760 }}>{children}</div>
    </section>
  );
}
