const TYPE_ICONS = {
  text:      '¶',
  heading1:  'H1',
  heading2:  'H2',
  button:    '⬜',
  link:      '🔗',
  image:     '🖼',
  container: '▭',
  divider:   '─',
  section:   '▬',
  video:     '▶',
  input:     '⌨',
  textarea:  '≡',
  badge:     '⬡',
};

function getLayerLabel(el) {
  return el.text || el.alt || el.placeholder || el.type;
}

export default function LayersPanel({
  elements,
  selectedId,
  selectElement,
  toggleVisibility,
  toggleLock,
  moveLayerUp,
  moveLayerDown,
}) {
  if (elements.length === 0) {
    return <p className="no-selection">Keine Elemente auf dem Canvas.</p>;
  }

  // Highest z-index (last in array) shown first
  const reversed = [...elements].reverse();

  return (
    <div>
      <p className="panel-title">Ebenen ({elements.length})</p>
      {reversed.map(el => (
        <div
          key={el.id}
          className={[
            'layer-item',
            el.id === selectedId ? 'selected' : '',
            el.visible === false  ? 'hidden'   : '',
          ].filter(Boolean).join(' ')}
          onClick={() => selectElement(el.id)}
          title={`${el.type}${el.text ? ': ' + el.text : ''}`}
        >
          <span style={{ fontSize: '0.7rem', opacity: 0.65, minWidth: 18, textAlign: 'center' }}>
            {TYPE_ICONS[el.type] || '?'}
          </span>

          <span className="layer-label">{getLayerLabel(el)}</span>

          {el.locked && (
            <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>🔒</span>
          )}

          <div className="layer-actions" onClick={e => e.stopPropagation()}>
            <button
              className="layer-btn"
              title="Nach oben (vorne)"
              onClick={() => moveLayerUp(el.id)}
            >↑</button>
            <button
              className="layer-btn"
              title="Nach unten (hinten)"
              onClick={() => moveLayerDown(el.id)}
            >↓</button>
            <button
              className="layer-btn"
              title={el.visible === false ? 'Einblenden' : 'Ausblenden'}
              onClick={() => toggleVisibility(el.id)}
              style={{ opacity: el.visible === false ? 0.4 : 1 }}
            >◉</button>
            <button
              className="layer-btn"
              title={el.locked ? 'Entsperren' : 'Sperren'}
              onClick={() => toggleLock(el.id)}
            >{el.locked ? '🔒' : '🔓'}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
