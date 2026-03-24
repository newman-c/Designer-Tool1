/**
 * Toolbar – Kopfzeilen-Bereich des Website Designers
 *
 * Wird von App.jsx in der <header> Region verwendet,
 * falls eine eigenständige Toolbar-Komponente benötigt wird.
 */
export default function Toolbar({ title = 'Website Designer', logo = '🎨', children }) {
  return (
    <header className="app-header">
      <span className="app-logo">{logo}</span>
      <h1 className="app-title">{title}</h1>
      {children && <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>{children}</div>}
    </header>
  );
}
