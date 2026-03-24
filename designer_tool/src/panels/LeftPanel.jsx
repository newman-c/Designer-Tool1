import LayersPanel from '../components/LayersPanel';
import ComponentPresetsPanel from '../components/ComponentPresetsPanel';
import { TEMPLATES } from '../utils/templates';

function TemplatesTab({ loadTemplate }) {
  return (
    <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p className="panel-title" style={{ margin: 0, padding: '8px 6px 6px' }}>Template wählen</p>
      {TEMPLATES.map(tpl => (
        <button
          key={tpl.id}
          onClick={() => loadTemplate(tpl.id)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 3,
            padding: '10px 12px',
            background: '#1e1e2e',
            border: '1px solid #313244',
            borderRadius: 8,
            color: '#cdd6f4',
            cursor: 'pointer',
            textAlign: 'left',
            width: '100%',
            transition: 'background 0.12s, border-color 0.12s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#313244'; e.currentTarget.style.borderColor = 'rgba(203,166,247,0.4)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#1e1e2e'; e.currentTarget.style.borderColor = '#313244'; }}
        >
          <span style={{ fontSize: '1.2rem' }}>{tpl.icon}</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#cba6f7' }}>{tpl.name}</span>
          <span style={{ fontSize: '0.72rem', color: '#6c7086', lineHeight: 1.3 }}>{tpl.description}</span>
        </button>
      ))}
    </div>
  );
}

const ELEMENTS = [
  { type: 'text',      icon: '¶',  label: 'Absatz / Text' },
  { type: 'heading1',  icon: 'H1', label: 'Überschrift 1' },
  { type: 'heading2',  icon: 'H2', label: 'Überschrift 2' },
  { type: 'button',    icon: '⬜', label: 'Button' },
  { type: 'link',      icon: '🔗', label: 'Link' },
  { type: 'image',     icon: '🖼', label: 'Bild' },
  { type: 'container', icon: '▭',  label: 'Container / Box' },
  { type: 'divider',   icon: '─',  label: 'Trennlinie' },
  { type: 'section',   icon: '▬',  label: 'Section / Abschnitt' },
  { type: 'video',     icon: '▶',  label: 'Video / Embed' },
  { type: 'input',     icon: '⌨',  label: 'Eingabefeld' },
  { type: 'textarea',  icon: '≡',  label: 'Textarea' },
  { type: 'badge',     icon: '⬡',  label: 'Badge / Tag' },
  { type: 'circle',   icon: '○',  label: 'Kreis / Circle' },
];

export default function LeftPanel({
  leftTab, setLeftTab,
  addElement,
  duplicateSelected, undoAction, deleteSelected, clearCanvas,
  exportHtml, saveProject, loadProject, loadTemplate,
  elements, selectedId, selectElement,
  toggleVisibility, toggleLock,
  moveLayerUp, moveLayerDown,
  addPreset,
  collapsed, setCollapsed,
}) {
  return (
    <aside className={`panel${collapsed ? ' collapsed' : ''}`}>

      {/* ── Einklapp-Button ── */}
      <button
        className="panel-collapse-btn"
        onClick={() => setCollapsed(v => !v)}
        title={collapsed ? 'Panel ausklappen' : 'Panel einklappen'}
      >{collapsed ? '›' : '‹'}</button>

      {collapsed && (
        <div className="panel-icon-strip">
          <button className="panel-icon-strip-btn" title="Elemente" onClick={() => { setCollapsed(false); setLeftTab('elements'); }}>⊞</button>
          <button className="panel-icon-strip-btn" title="Ebenen"   onClick={() => { setCollapsed(false); setLeftTab('layers'); }}>☰</button>
          <button className="panel-icon-strip-btn" title="Presets"  onClick={() => { setCollapsed(false); setLeftTab('presets'); }}>⊙</button>
          <button className="panel-icon-strip-btn" title="Templates" onClick={() => { setCollapsed(false); setLeftTab('templates'); }}>📋</button>
        </div>
      )}

      <div style={{ display: collapsed ? 'none' : 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>

        {/* ── Tabs ── */}
        <div className="panel-tabs-grid">
          {[
            { key: 'elements',  icon: '⊞', label: 'Elemente' },
            { key: 'layers',    icon: '☰', label: 'Ebenen'   },
            { key: 'presets',   icon: '⊙', label: 'Presets'  },
            { key: 'templates', icon: '📋', label: 'Templates'},
          ].map(({ key, icon, label }) => (
            <button
              key={key}
              className={`panel-tab-grid${leftTab === key ? ' active' : ''}`}
              onClick={() => setLeftTab(key)}
              title={label}
            >
              <span className="panel-tab-icon">{icon}</span>
              <span className="panel-tab-label">{label}</span>
            </button>
          ))}
        </div>

        {/* ══ ELEMENTE-TAB ════════════════════════════════════ */}
        {leftTab === 'elements' && (
          <div>
            <p className="panel-title">Elemente einfügen</p>
            <ul className="element-list">
              {ELEMENTS.map(({ type, icon, label }) => (
                <li key={type} className="element-item" onClick={() => addElement(type)}>
                  <span className="icon">{icon}</span> {label}
                </li>
              ))}
            </ul>
            <hr className="panel-divider" />
            <p className="panel-title">Werkzeuge</p>
            <ul className="element-list">
              <li className="element-item action-accent" onClick={duplicateSelected} title="Strg+D">
                <span className="icon">⧉</span> Duplizieren
              </li>
              <li className="element-item action-accent" onClick={undoAction} title="Strg+Z">
                <span className="icon">↩</span> Rückgängig
              </li>
              <li className="element-item action-danger" onClick={deleteSelected} title="Entf">
                <span className="icon">✕</span> Element löschen
              </li>
              <li className="element-item action-danger" onClick={clearCanvas}>
                <span className="icon">🧹</span> Canvas leeren
              </li>
            </ul>
            <hr className="panel-divider" />
            <p className="panel-title">Exportieren</p>
            <ul className="element-list">
              <li className="element-item action-accent" onClick={exportHtml}>
                <span className="icon">⬇</span> HTML Export
              </li>
              <li className="element-item" onClick={saveProject}>
                <span className="icon">💾</span> Speichern
              </li>
              <li className="element-item" onClick={loadProject}>
                <span className="icon">📂</span> Laden
              </li>
              <li className="element-item" onClick={() => setLeftTab('templates')}>
                <span className="icon">📋</span> Templates wählen
              </li>
            </ul>
          </div>
        )}

        {/* ══ EBENEN-TAB ══════════════════════════════════════ */}
        {leftTab === 'layers' && (
          <LayersPanel
            elements={elements}
            selectedId={selectedId}
            selectElement={selectElement}
            toggleVisibility={toggleVisibility}
            toggleLock={toggleLock}
            moveLayerUp={moveLayerUp}
            moveLayerDown={moveLayerDown}
          />
        )}

        {/* ══ PRESETS-TAB ═════════════════════════════════════ */}
        {leftTab === 'presets' && (
          <ComponentPresetsPanel addPreset={addPreset} />
        )}

        {/* ══ TEMPLATES-TAB ═══════════════════════════════════ */}
        {leftTab === 'templates' && (
          <TemplatesTab loadTemplate={loadTemplate} />
        )}

      </div>
    </aside>
  );
}
