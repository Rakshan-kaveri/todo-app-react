export default function PageHeader({ title, subtitle }) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </header>
  );
}
