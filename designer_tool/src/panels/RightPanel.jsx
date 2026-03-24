// ── WCAG Kontrast-Checker ────────────────────────────────────
function hexToLinear(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = ((n >> 16) & 0xff) / 255;
  const g = ((n >>  8) & 0xff) / 255;
  const b = ( n        & 0xff) / 255;
  const lin = c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = hexToLinear(hex1);
  const l2 = hexToLinear(hex2);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function A11yResult({ fg, bg, fontSize }) {
  if (!fg || !bg || !fg.startsWith('#') || !bg.startsWith('#')) return null;
  try {
    const ratio   = contrastRatio(fg, bg);
    const isLarge = (fontSize || 16) >= 18;
    const aa  = isLarge ? 3.0 : 4.5;
    const aaa = isLarge ? 4.5 : 7.0;
    const passAA  = ratio >= aa;
    const passAAA = ratio >= aaa;
    const cls = passAAA ? 'a11y-pass' : passAA ? 'a11y-warn' : 'a11y-fail';
    return (
      <div className={`a11y-result ${cls}`}>
        Kontrast: {ratio.toFixed(2)}:1
        &nbsp;·&nbsp;
        {passAAA ? 'AAA ✓' : passAA ? 'AA ✓ (kein AAA)' : 'AA ✗ – zu wenig Kontrast'}
      </div>
    );
  } catch {
    return null;
  }
}

// ── Typ-Beschriftungen ────────────────────────────────────────
const TYPE_LABELS = {
  text:      '¶ Absatz',
  heading1:  'H1 Überschrift',
  heading2:  'H2 Überschrift',
  button:    '⬜ Button',
  link:      '🔗 Link',
  image:     '🖼 Bild',
  container: '▭ Container',
  divider:   '─ Trennlinie',
  section:   '▬ Section',
  video:     '▶ Video',
  input:     '⌨ Eingabefeld',
  textarea:  '≡ Textarea',
  badge:     '⬡ Badge',
};

export default function RightPanel({
  element,
  update,
  deleteSelected,
  toggleVisibility,
  toggleLock,
  globalColors,
  collapsed,
  setCollapsed,
}) {
  if (!element) {
    return (
      <aside className={`panel panel-right${collapsed ? ' collapsed' : ''}`}>
        <button className="panel-collapse-btn" onClick={() => setCollapsed(v => !v)} title={collapsed ? 'Panel ausklappen' : 'Panel einklappen'}>
          {collapsed ? '‹' : '›'}
        </button>
        <div style={{ display: collapsed ? 'none' : 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>
          <p className="panel-title">Eigenschaften</p>
          <p className="no-selection">Element auswählen oder<br />hinzufügen ←</p>
        </div>
      </aside>
    );
  }

  const t  = element.type;
  const id = element.id;
  const showText = ['text', 'heading1', 'heading2', 'button', 'link', 'badge'].includes(t);

  return (
    <aside className={`panel panel-right${collapsed ? ' collapsed' : ''}`}>
      <button className="panel-collapse-btn" onClick={() => setCollapsed(v => !v)} title={collapsed ? 'Panel ausklappen' : 'Panel einklappen'}>
        {collapsed ? '‹' : '›'}
      </button>
      {collapsed && (
        <div className="panel-icon-strip">
          <button className="panel-icon-strip-btn" title="Eigenschaften" onClick={() => setCollapsed(false)}>⚙</button>
        </div>
      )}
      <div style={{ display: collapsed ? 'none' : 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}>
      <p className="panel-title">Eigenschaften</p>

      {/* ── Typ-Badge ── */}
      <span className="prop-type-badge">{TYPE_LABELS[t] || t}</span>

      {/* ── Sichtbarkeit / Sperren ── */}
      <div className="toggle-row">
        <button
          className={`toggle-btn${element.visible === false ? '' : ' active'}`}
          onClick={() => toggleVisibility(id)}
          title="Sichtbarkeit umschalten"
        >
          {element.visible === false ? '◎ Versteckt' : '◉ Sichtbar'}
        </button>
        <button
          className={`toggle-btn${element.locked ? ' active' : ''}`}
          onClick={() => toggleLock(id)}
          title="Sperren / Entsperren"
        >
          {element.locked ? '🔒 Gesperrt' : '🔓 Frei'}
        </button>
      </div>

      {/* ── Position ── */}
      <div className="property-group">
        <span className="property-label">Position</span>
        <div className="xy-row">
          <div>
            <input
              className="property-input"
              type="number"
              value={element.x}
              onChange={e => update(id, { x: Number(e.target.value) })}
            />
            <div className="xy-label">X</div>
          </div>
          <div>
            <input
              className="property-input"
              type="number"
              value={element.y}
              onChange={e => update(id, { y: Number(e.target.value) })}
            />
            <div className="xy-label">Y</div>
          </div>
        </div>
      </div>

      {/* ── TEXT / ÜBERSCHRIFT / BUTTON / LINK / BADGE ── */}
      {showText && (
        <div className="property-group">
          <span className="property-label">Text</span>
          <input
            className="property-input"
            type="text"
            value={element.text || ''}
            onChange={e => update(id, { text: e.target.value })}
          />

          <span className="property-label">Textfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.color || '#000000'}
            onChange={e => update(id, { color: e.target.value })}
          />

          {t !== 'badge' && (
            <>
              <span className="property-label">Schriftgröße (px)</span>
              <input
                className="property-input"
                type="number"
                min="8" max="200"
                value={element.fontSize || 16}
                onChange={e => update(id, { fontSize: Number(e.target.value) })}
              />

              <span className="property-label">Schriftstärke</span>
              <select
                className="property-input"
                value={element.fontWeight || 'normal'}
                onChange={e => update(id, { fontWeight: e.target.value })}
              >
                <option value="normal">Normal</option>
                <option value="bold">Fett (Bold)</option>
                <option value="600">Semi Bold (600)</option>
                <option value="300">Light (300)</option>
              </select>

              <span className="property-label">Schriftart (Font)</span>
              <select
                className="property-input"
                value={element.fontFamily || 'inherit'}
                onChange={e => update(id, { fontFamily: e.target.value })}
              >
                <option value="inherit">System Standard</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="Verdana, sans-serif">Verdana</option>
                <option value="'Trebuchet MS', sans-serif">Trebuchet MS</option>
                <option value="'Georgia', serif">Georgia</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="'Courier New', monospace">Courier New</option>
                <option value="Impact, sans-serif">Impact</option>
                <option value="'Comic Sans MS', cursive">Comic Sans MS</option>
              </select>

              <span className="property-label">Textausrichtung</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {['left','center','right','justify'].map(align => (
                  <button
                    key={align}
                    onClick={() => update(id, { textAlign: align })}
                    style={{
                      flex: 1, padding: '5px 2px', fontSize: '0.75rem', cursor: 'pointer',
                      borderRadius: 4, border: '1px solid #313244',
                      background: (element.textAlign || 'left') === align ? 'rgba(203,166,247,0.2)' : '#1e1e2e',
                      color: (element.textAlign || 'left') === align ? '#cba6f7' : '#6c7086',
                    }}
                    title={align}
                  >
                    {align === 'left' ? '⬅' : align === 'center' ? '↔' : align === 'right' ? '➡' : '≡'}
                  </button>
                ))}
              </div>

              <span className="property-label">Zeilenhöhe</span>
              <input
                className="property-input"
                type="number" min="0.8" max="4" step="0.1"
                value={element.lineHeight || 1.4}
                onChange={e => update(id, { lineHeight: Number(e.target.value) })}
              />

              <span className="property-label">Buchstabenabstand (px)</span>
              <input
                className="property-input"
                type="number" min="-5" max="30" step="0.5"
                value={element.letterSpacing ?? 0}
                onChange={e => update(id, { letterSpacing: Number(e.target.value) })}
              />
            </>
          )}
        </div>
      )}

      {/* ── BUTTON spezifisch ── */}
      {t === 'button' && (
        <div className="property-group">
          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#4a90d9'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />
          <A11yResult fg={element.color} bg={element.bgColor || '#4a90d9'} fontSize={element.fontSize} />

          <span className="property-label">Eckenradius (px)</span>
          <input
            className="property-input"
            type="number" min="0" max="60"
            value={element.borderRadius ?? 6}
            onChange={e => update(id, { borderRadius: Number(e.target.value) })}
          />

          <span className="property-label">Link-URL (href, optional)</span>
          <input
            className="property-input"
            type="text"
            placeholder="https://..."
            value={element.href || ''}
            onChange={e => update(id, { href: e.target.value })}
          />

          <span className="property-label">Link öffnen in</span>
          <select
            className="property-input"
            value={element.target || '_self'}
            onChange={e => update(id, { target: e.target.value })}
          >
            <option value="_self">Gleichem Tab</option>
            <option value="_blank">Neuem Tab</option>
          </select>
        </div>
      )}

      {/* ── LINK spezifisch ── */}
      {t === 'link' && (
        <div className="property-group">
          <span className="property-label">URL (href)</span>
          <input
            className="property-input"
            type="text"
            placeholder="https://..."
            value={element.href || ''}
            onChange={e => update(id, { href: e.target.value })}
          />
          <A11yResult fg={element.color} bg="#ffffff" fontSize={element.fontSize} />
        </div>
      )}

      {/* ── TEXT / HEADING Kontrast ── */}
      {(t === 'text' || t === 'heading1' || t === 'heading2') && (
        <div className="property-group">
          <A11yResult fg={element.color} bg="#ffffff" fontSize={element.fontSize} />
        </div>
      )}

      {/* ── BADGE spezifisch ── */}
      {t === 'badge' && (
        <div className="property-group">
          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#cba6f7'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Schriftgröße (px)</span>
          <input
            className="property-input"
            type="number" min="8" max="72"
            value={element.fontSize || 12}
            onChange={e => update(id, { fontSize: Number(e.target.value) })}
          />

          <span className="property-label">Eckenradius (px)</span>
          <input
            className="property-input"
            type="number" min="0" max="50"
            value={element.borderRadius ?? 20}
            onChange={e => update(id, { borderRadius: Number(e.target.value) })}
          />
          <A11yResult fg={element.color} bg={element.bgColor || '#cba6f7'} fontSize={element.fontSize} />
        </div>
      )}

      {/* ── BILD ── */}
      {t === 'image' && (
        <div className="property-group">
          <span className="property-label">Bild hochladen</span>
          <label style={{
            display: 'block',
            padding: '7px 12px',
            background: 'var(--accent)',
            color: '#fff',
            borderRadius: 6,
            cursor: 'pointer',
            textAlign: 'center',
            fontSize: '0.82rem',
            fontWeight: 600,
            marginBottom: 6,
          }}>
            📁 Datei wählen…
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={e => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => update(id, { src: ev.target.result });
                reader.readAsDataURL(file);
              }}
            />
          </label>

          <span className="property-label">oder Bild-URL eingeben</span>
          <input
            className="property-input"
            type="text"
            placeholder="https://..."
            value={element.src?.startsWith('data:') ? '(lokale Datei hochgeladen)' : element.src || ''}
            readOnly={element.src?.startsWith('data:')}
            onChange={e => update(id, { src: e.target.value })}
          />
          {element.src?.startsWith('data:') && (
            <button
              style={{ marginTop: 4, fontSize: '0.75rem', padding: '3px 8px', cursor: 'pointer',
                background: 'transparent', border: '1px solid var(--border)', borderRadius: 4, color: 'var(--text-secondary)' }}
              onClick={() => update(id, { src: '' })}
            >✕ Bild entfernen</button>
          )}

          <span className="property-label">Alt-Text (Barrierefreiheit)</span>
          <input
            className="property-input"
            type="text"
            placeholder="Bildbeschreibung…"
            value={element.alt || ''}
            onChange={e => update(id, { alt: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.imgWidth || 200}
            onChange={e => update(id, { imgWidth: Number(e.target.value) })}
          />

          <span className="property-label">Höhe (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.imgHeight || 150}
            onChange={e => update(id, { imgHeight: Number(e.target.value) })}
          />

          <span className="property-label">Skalierung (object-fit)</span>
          <select
            className="property-input"
            value={element.objectFit || 'cover'}
            onChange={e => update(id, { objectFit: e.target.value })}
          >
            <option value="cover">Cover (Ausschnitt)</option>
            <option value="contain">Contain (Vollbild)</option>
            <option value="fill">Fill (Strecken)</option>
            <option value="none">None (Original)</option>
          </select>
        </div>
      )}

      {/* ── CONTAINER ── */}
      {t === 'container' && (
        <div className="property-group">
          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#f0f0f8'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.boxWidth || 200}
            onChange={e => update(id, { boxWidth: Number(e.target.value) })}
          />

          <span className="property-label">Höhe (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.boxHeight || 120}
            onChange={e => update(id, { boxHeight: Number(e.target.value) })}
          />

          <span className="property-label">Eckenradius (px)</span>
          <input
            className="property-input"
            type="number" min="0" max="200"
            value={element.borderRadius ?? 4}
            onChange={e => update(id, { borderRadius: Number(e.target.value) })}
          />
        </div>
      )}

      {/* ── RAHMEN & SCHATTEN (Container / Section / Button / Badge / Circle) ── */}
      {['container','section','button','badge','circle'].includes(t) && (
        <div className="property-group">
          <span className="property-label">Rahmenbreite (px)</span>
          <input
            className="property-input"
            type="number" min="0" max="20"
            value={element.borderWidth ?? 0}
            onChange={e => update(id, { borderWidth: Number(e.target.value) })}
          />
          {(element.borderWidth ?? 0) > 0 && (
            <>
              <span className="property-label">Rahmenstil</span>
              <select
                className="property-input"
                value={element.borderStyle || 'solid'}
                onChange={e => update(id, { borderStyle: e.target.value })}
              >
                <option value="solid">Durchgezogen</option>
                <option value="dashed">Gestrichelt</option>
                <option value="dotted">Gepunktet</option>
                <option value="double">Doppelt</option>
              </select>
              <span className="property-label">Rahmenfarbe</span>
              <input
                className="property-input"
                type="color"
                value={element.borderColor || '#cccccc'}
                onChange={e => update(id, { borderColor: e.target.value })}
              />
            </>
          )}

          <span className="property-label">Schatten</span>
          <select
            className="property-input"
            value={element.boxShadow || 'none'}
            onChange={e => update(id, { boxShadow: e.target.value })}
          >
            <option value="none">Kein Schatten</option>
            <option value="0 2px 8px rgba(0,0,0,0.15)">Leicht</option>
            <option value="0 4px 16px rgba(0,0,0,0.25)">Mittel</option>
            <option value="0 8px 32px rgba(0,0,0,0.4)">Stark</option>
            <option value="0 2px 0 rgba(0,0,0,0.3)">Unten</option>
            <option value="inset 0 2px 6px rgba(0,0,0,0.2)">Innen</option>
            <option value="0 0 0 3px rgba(203,166,247,0.5)">Glow Lila</option>
            <option value="0 0 0 3px rgba(74,144,217,0.5)">Glow Blau</option>
          </select>
        </div>
      )}

      {/* ── TRENNLINIE ── */}
      {t === 'divider' && (
        <div className="property-group">
          <span className="property-label">Farbe</span>
          <input
            className="property-input"
            type="color"
            value={element.color || '#cccccc'}
            onChange={e => update(id, { color: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.dividerWidth || 200}
            onChange={e => update(id, { dividerWidth: Number(e.target.value) })}
          />

          <span className="property-label">Dicke (px)</span>
          <input
            className="property-input"
            type="number" min="1" max="20"
            value={element.dividerThickness || 2}
            onChange={e => update(id, { dividerThickness: Number(e.target.value) })}
          />
        </div>
      )}

      {/* ── SECTION ── */}
      {t === 'section' && (
        <div className="property-group">
          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#f8f9fa'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.sectionWidth || 680}
            onChange={e => update(id, { sectionWidth: Number(e.target.value) })}
          />

          <span className="property-label">Höhe (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.sectionHeight || 180}
            onChange={e => update(id, { sectionHeight: Number(e.target.value) })}
          />

          <span className="property-label">Eckenradius (px)</span>
          <input
            className="property-input"
            type="number" min="0" max="100"
            value={element.borderRadius ?? 0}
            onChange={e => update(id, { borderRadius: Number(e.target.value) })}
          />
        </div>
      )}

      {/* ── VIDEO ── */}
      {t === 'video' && (
        <div className="property-group">
          <span className="property-label">Lokale Video-Datei hochladen</span>
          <label style={{
            display: 'block',
            padding: '7px 12px',
            background: 'var(--accent)',
            color: '#fff',
            borderRadius: 6,
            cursor: 'pointer',
            textAlign: 'center',
            fontSize: '0.82rem',
            fontWeight: 600,
            marginBottom: 6,
          }}>
            🎬 Video-Datei wählen…
            <input
              type="file"
              accept="video/*"
              style={{ display: 'none' }}
              onChange={e => {
                const file = e.target.files?.[0];
                if (!file) return;
                const url = URL.createObjectURL(file);
                update(id, { src: url, videoType: 'local' });
              }}
            />
          </label>

          <span className="property-label">oder Embed-URL (YouTube / Vimeo)</span>
          <input
            className="property-input"
            type="text"
            placeholder="https://www.youtube.com/embed/..."
            value={(element.videoType === 'local') ? '(lokale Datei)' : element.src || ''}
            readOnly={element.videoType === 'local'}
            onChange={e => update(id, { src: e.target.value, videoType: 'embed' })}
          />
          {element.videoType === 'local' && (
            <button
              style={{ marginTop: 4, fontSize: '0.75rem', padding: '3px 8px', cursor: 'pointer',
                background: 'transparent', border: '1px solid var(--border)', borderRadius: 4, color: 'var(--text-secondary)' }}
              onClick={() => update(id, { src: '', videoType: 'embed' })}
            >✕ Video entfernen</button>
          )}

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.videoWidth || 400}
            onChange={e => update(id, { videoWidth: Number(e.target.value) })}
          />

          <span className="property-label">Höhe (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.videoHeight || 225}
            onChange={e => update(id, { videoHeight: Number(e.target.value) })}
          />
        </div>
      )}

      {/* ── INPUT ── */}
      {t === 'input' && (
        <div className="property-group">
          <span className="property-label">Eingabe-Typ</span>
          <select
            className="property-input"
            value={element.inputType || 'text'}
            onChange={e => update(id, { inputType: e.target.value })}
          >
            <option value="text">Text</option>
            <option value="email">E-Mail</option>
            <option value="password">Passwort</option>
            <option value="number">Zahl</option>
            <option value="tel">Telefon</option>
            <option value="url">URL</option>
            <option value="date">Datum</option>
          </select>

          <span className="property-label">Platzhalter-Text</span>
          <input
            className="property-input"
            type="text"
            value={element.placeholder || ''}
            onChange={e => update(id, { placeholder: e.target.value })}
          />

          <span className="property-label">Label (optional)</span>
          <input
            className="property-input"
            type="text"
            placeholder="z.B. Ihr Name"
            value={element.label || ''}
            onChange={e => update(id, { label: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.inputWidth || 220}
            onChange={e => update(id, { inputWidth: Number(e.target.value) })}
          />

          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#ffffff'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Rahmenfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.borderColor || '#cccccc'}
            onChange={e => update(id, { borderColor: e.target.value })}
          />
        </div>
      )}

      {/* ── TEXTAREA ── */}
      {t === 'textarea' && (
        <div className="property-group">
          <span className="property-label">Platzhalter-Text</span>
          <input
            className="property-input"
            type="text"
            value={element.placeholder || ''}
            onChange={e => update(id, { placeholder: e.target.value })}
          />

          <span className="property-label">Breite (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.textareaWidth || 260}
            onChange={e => update(id, { textareaWidth: Number(e.target.value) })}
          />

          <span className="property-label">Höhe (px)</span>
          <input
            className="property-input"
            type="number" min="10"
            value={element.textareaHeight || 110}
            onChange={e => update(id, { textareaHeight: Number(e.target.value) })}
          />

          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#ffffff'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Rahmenfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.borderColor || '#cccccc'}
            onChange={e => update(id, { borderColor: e.target.value })}
          />
        </div>
      )}

      {/* ── KREIS ── */}
      {t === 'circle' && (
        <div className="property-group">
          <span className="property-label">Hintergrundfarbe</span>
          <input
            className="property-input"
            type="color"
            value={element.bgColor || '#cba6f7'}
            onChange={e => update(id, { bgColor: e.target.value })}
          />

          <span className="property-label">Größe (px)</span>
          <input
            className="property-input"
            type="number" min="10" max="600"
            value={element.circleSize || 100}
            onChange={e => update(id, { circleSize: Number(e.target.value) })}
          />
        </div>
      )}

      {/* ── OPACITY ── */}
      <div className="property-group">
        <span className="property-label">Deckkraft: {element.opacity ?? 100}%</span>
        <input
          className="property-input"
          type="range" min="0" max="100"
          value={element.opacity ?? 100}
          onChange={e => update(id, { opacity: Number(e.target.value) })}
          style={{ padding: '4px 0', cursor: 'pointer' }}
        />
      </div>

      {/* ── Globale Farbpalette ── */}
      {globalColors && globalColors.length > 0 && (
        <div className="property-group">
          <span className="property-label">Globale Farben (klicken zum Anwenden)</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {globalColors.map((c, i) => (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: c,
                  cursor: 'pointer',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'transform 0.1s',
                }}
                title={c}
                onClick={() => {
                  if (['text','heading1','heading2','link'].includes(t)) update(id, { color: c });
                  else if (['button','container','section','badge'].includes(t)) update(id, { bgColor: c });
                  else if (t === 'divider') update(id, { color: c });
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.3)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Element löschen ── */}
      <button className="btn-delete-el" onClick={deleteSelected}>
        ✕ Element löschen
      </button>

      </div>
    </aside>
  );
}
