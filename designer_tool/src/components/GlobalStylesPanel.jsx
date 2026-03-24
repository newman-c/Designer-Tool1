const PRESET_PALETTES = [
  {
    name: 'Catppuccin Mocha',
    colors: ['#cba6f7', '#4a90d9', '#f38ba8', '#a6e3a1', '#fab387', '#89dceb'],
  },
  {
    name: 'Oceanic',
    colors: ['#0d7377', '#14a085', '#87d7d6', '#5a3e85', '#e8a838', '#d72631'],
  },
  {
    name: 'Sunset',
    colors: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'],
  },
  {
    name: 'Grayscale',
    colors: ['#f8f9fa', '#dee2e6', '#adb5bd', '#6c757d', '#343a40', '#212529'],
  },
  {
    name: 'Pastel',
    colors: ['#ffd6e7', '#ffefcc', '#ccffdd', '#cce5ff', '#e0ccff', '#ffd6cc'],
  },
];

export default function GlobalStylesPanel({ colors, onChange, onClose }) {
  function updateColor(index, newColor) {
    const next = [...colors];
    next[index] = newColor;
    onChange(next);
  }

  return (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-content">

        <div className="modal-header">
          <h2 className="modal-title">🎨 Globale Farben</h2>
          <button className="modal-close" onClick={onClose} title="Schließen">✕</button>
        </div>

        <div className="modal-body">

          <div className="modal-field">
            <label className="modal-label">Farben anpassen (auf Kreis klicken):</label>
            <div className="color-grid">
              {colors.map((c, i) => (
                <div key={i} className="color-grid-item">
                  <input
                    type="color"
                    value={c}
                    onChange={e => updateColor(i, e.target.value)}
                    title={`Farbe ${i + 1}: ${c}`}
                  />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-field">
            <label className="modal-label">Farbpaletten-Presets:</label>
            {PRESET_PALETTES.map(palette => (
              <button
                key={palette.name}
                onClick={() => onChange([...palette.colors])}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'transparent',
                  border: '1px solid #313244',
                  borderRadius: 6,
                  padding: '6px 12px',
                  cursor: 'pointer',
                  color: '#cdd6f4',
                  fontSize: '0.78rem',
                  width: '100%',
                  marginBottom: 6,
                  transition: 'background 0.12s',
                }}
                onMouseOver={e => e.currentTarget.style.background = '#313244'}
                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
              >
                {palette.colors.map((c, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: c,
                      border: '1px solid rgba(255,255,255,0.15)',
                    }}
                  />
                ))}
                <span style={{ marginLeft: 4 }}>{palette.name}</span>
              </button>
            ))}
          </div>

        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Schließen</button>
        </div>

      </div>
    </div>
  );
}
