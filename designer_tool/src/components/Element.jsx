export default function Element({
  element,
  selected,
  editing,
  setEditingId,
  select,
  update,
  snapToGrid = true,
  gridSize   = 20,
}) {
  const el = element;

  // ── Snap helper ──────────────────────────────────────────────
  function snap(val) {
    return snapToGrid ? Math.round(val / gridSize) * gridSize : val;
  }

  // ── Drag ─────────────────────────────────────────────────────
  function onMouseDown(e) {
    if (el.locked) return;
    e.stopPropagation();
    select(el.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX  = el.x;
    const origY  = el.y;

    function onMouseMove(ev) {
      update(el.id, {
        x: snap(origX + ev.clientX - startX),
        y: snap(origY + ev.clientY - startY),
      });
    }

    function onMouseUp() {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup',   onMouseUp);
    }

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup',   onMouseUp);
  }

  // ── Inline-Editing (Doppelklick) ─────────────────────────────
  function onDoubleClick(e) {
    if (el.locked) return;
    const editable = ['text', 'heading1', 'heading2', 'button', 'link', 'badge'];
    if (editable.includes(el.type)) {
      e.stopPropagation();
      setEditingId(el.id);
    }
  }

  // ── CSS-Klassen ──────────────────────────────────────────────
  const className = [
    'design-element',
    selected  ? 'selected' : '',
    el.locked ? 'locked'   : '',
  ].filter(Boolean).join(' ');

  const posStyle = {
    left:    el.x + 'px',
    top:     el.y + 'px',
    opacity: el.opacity !== undefined ? el.opacity / 100 : 1,
  };

  // Gemeinsamer Style für Inline-Input-Overlay
  const inlineBase = {
    background:  'transparent',
    border:      'none',
    outline:     '1px dashed #cba6f7',
    fontFamily:  'inherit',
    cursor:      'text',
    padding:     0,
  };

  // ── Inhalt rendern ───────────────────────────────────────────
  function renderContent() {
    const t = el.type;

    // ── Text / Überschriften ──────────────────────────────────
    if (t === 'text' || t === 'heading1' || t === 'heading2') {
      const Tag = t === 'heading1' ? 'h1' : t === 'heading2' ? 'h2' : 'p';
      const ts  = {
        color:         el.color,
        fontSize:      (el.fontSize      || 16) + 'px',
        fontWeight:    el.fontWeight     || 'normal',
        fontFamily:    el.fontFamily     || 'inherit',
        textAlign:     el.textAlign      || 'left',
        lineHeight:    el.lineHeight     || 'normal',
        letterSpacing: el.letterSpacing !== undefined ? el.letterSpacing + 'px' : 'normal',
        margin:        0,
      };
      if (editing) {
        return (
          <Tag style={ts}>
            <input
              autoFocus
              value={el.text || ''}
              onChange={e => update(el.id, { text: e.target.value })}
              onBlur={() => setEditingId(null)}
              onClick={e => e.stopPropagation()}
              onMouseDown={e => e.stopPropagation()}
              style={{ ...inlineBase, color: 'inherit', fontSize: 'inherit', fontWeight: 'inherit', minWidth: 60 }}
            />
          </Tag>
        );
      }
      return <Tag style={ts}>{el.text}</Tag>;
    }

    // ── Button ────────────────────────────────────────────────
    if (t === 'button') {
      const bs = {
        color:         el.color,
        fontSize:      (el.fontSize      || 14) + 'px',
        fontWeight:    el.fontWeight     || 'normal',
        fontFamily:    el.fontFamily     || 'inherit',
        background:    el.bgColor        || '#4a90d9',
        border:        el.borderWidth ? `${el.borderWidth}px ${el.borderStyle || 'solid'} ${el.borderColor || '#cccccc'}` : 'none',
        borderRadius:  (el.borderRadius  || 6) + 'px',
        padding:       '8px 20px',
        boxShadow:     el.boxShadow      || 'none',
      };
      if (editing) {
        return (
          <input
            autoFocus
            value={el.text || ''}
            onChange={e => update(el.id, { text: e.target.value })}
            onBlur={() => setEditingId(null)}
            onClick={e => e.stopPropagation()}
            onMouseDown={e => e.stopPropagation()}
            style={{ ...bs, ...inlineBase, outline: '1px dashed rgba(255,255,255,0.6)', textAlign: 'center', minWidth: 60 }}
          />
        );
      }
      if (el.href) {
        return (
          <a href={el.href} target={el.target || '_self'} onClick={e => e.preventDefault()}
            style={{ ...bs, cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
            {el.text}
          </a>
        );
      }
      return <button style={{ ...bs, cursor: 'pointer' }}>{el.text}</button>;
    }

    // ── Link ──────────────────────────────────────────────────
    if (t === 'link') {
      const ls = {
        color:          el.color,
        fontSize:       (el.fontSize  || 16) + 'px',
        fontWeight:     el.fontWeight || 'normal',
        textDecoration: 'underline',
      };
      if (editing) {
        return (
          <input
            autoFocus
            value={el.text || ''}
            onChange={e => update(el.id, { text: e.target.value })}
            onBlur={() => setEditingId(null)}
            onClick={e => e.stopPropagation()}
            onMouseDown={e => e.stopPropagation()}
            style={{ ...ls, ...inlineBase, minWidth: 40 }}
          />
        );
      }
      return (
        <a href={el.href || '#'} onClick={e => e.preventDefault()} style={ls}>
          {el.text}
        </a>
      );
    }

    // ── Bild ──────────────────────────────────────────────────
    if (t === 'image') {
      const w = (el.imgWidth  || 200) + 'px';
      const h = (el.imgHeight || 150) + 'px';
      if (el.src) {
        return (
          <img
            src={el.src}
            alt={el.alt || ''}
            draggable={false}
            style={{ display: 'block', width: w, height: h, objectFit: el.objectFit || 'cover' }}
            onError={ev => { ev.target.onerror = null; ev.target.style.display = 'none'; ev.target.nextSibling && (ev.target.nextSibling.style.display = 'flex'); }}
          />
        );
      }
      return (
        <div className="img-placeholder" style={{ width: w, height: h }}>
          <span style={{ fontSize: '2rem' }}>🖼</span>
          <span>Bild hochladen oder URL eingeben →</span>
        </div>
      );
    }

    // ── Container ─────────────────────────────────────────────
    if (t === 'container') {
      const bw = el.borderWidth ?? 0;
      return (
        <div style={{
          width:        (el.boxWidth    || 200) + 'px',
          height:       (el.boxHeight   || 120) + 'px',
          background:   el.bgColor      || '#f0f0f8',
          borderRadius: (el.borderRadius || 0)  + 'px',
          border:       bw > 0 ? `${bw}px ${el.borderStyle || 'solid'} ${el.borderColor || '#aaaacc'}` : '1.5px dashed #aaaacc',
          boxShadow:    el.boxShadow    || 'none',
        }} />
      );
    }

    // ── Trennlinie ────────────────────────────────────────────
    if (t === 'divider') {
      return (
        <hr style={{
          width:     (el.dividerWidth     || 200) + 'px',
          margin:    0,
          border:    'none',
          borderTop: (el.dividerThickness || 2) + 'px solid ' + (el.color || '#cccccc'),
        }} />
      );
    }

    // ── Section ───────────────────────────────────────────────
    if (t === 'section') {
      const bw = el.borderWidth ?? 0;
      return (
        <div
          className="section-placeholder"
          style={{
            width:        (el.sectionWidth  || 680) + 'px',
            height:       (el.sectionHeight || 180) + 'px',
            background:   el.bgColor        || '#f8f9fa',
            borderRadius: (el.borderRadius  || 0)   + 'px',
            border:       bw > 0 ? `${bw}px ${el.borderStyle || 'solid'} ${el.borderColor || '#cccccc'}` : '2px dashed #555577',
            boxShadow:    el.boxShadow      || 'none',
          }}
        >
          Section
        </div>
      );
    }

    // ── Video ─────────────────────────────────────────────────
    if (t === 'video') {
      const w = (el.videoWidth  || 400) + 'px';
      const h = (el.videoHeight || 225) + 'px';
      if (el.src) {
        if (el.videoType === 'local') {
          return (
            <video
              src={el.src}
              width={w}
              height={h}
              controls
              style={{ display: 'block', pointerEvents: 'none' }}
            />
          );
        }
        return (
          <iframe
            src={el.src}
            width={w}
            height={h}
            style={{ border: 'none', display: 'block', pointerEvents: 'none' }}
            title="Video"
            allowFullScreen
          />
        );
      }
      return (
        <div className="video-placeholder" style={{ width: w, height: h }}>
          <span style={{ fontSize: '2rem' }}>▶</span>
          <span>Video hochladen oder Embed-URL eingeben →</span>
        </div>
      );
    }

    // ── Eingabefeld ───────────────────────────────────────────
    if (t === 'input') {
      const inputStyle = {
        width:        (el.inputWidth  || 220) + 'px',
        background:   el.bgColor     || '#ffffff',
        border:       '1px solid ' + (el.borderColor || '#cccccc'),
        borderRadius: 4,
        padding:      '7px 10px',
        fontSize:     '0.9rem',
        color:        '#555',
        pointerEvents:'none',
        display:      'block',
        boxSizing:    'border-box',
      };
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {el.label && (
            <label style={{ fontSize: '0.8rem', color: '#333', fontWeight: 500 }}>{el.label}</label>
          )}
          <input
            readOnly
            type={el.inputType || 'text'}
            placeholder={el.placeholder || 'Eingabe…'}
            style={inputStyle}
          />
        </div>
      );
    }

    // ── Textarea ──────────────────────────────────────────────
    if (t === 'textarea') {
      return (
        <textarea
          readOnly
          placeholder={el.placeholder || 'Nachricht…'}
          style={{
            width:        (el.textareaWidth  || 260) + 'px',
            height:       (el.textareaHeight || 110) + 'px',
            background:   el.bgColor         || '#ffffff',
            border:       '1px solid ' + (el.borderColor || '#cccccc'),
            borderRadius: 4,
            padding:      '7px 10px',
            fontSize:     '0.9rem',
            color:        '#555',
            resize:       'none',
            pointerEvents:'none',
            display:      'block',
            boxSizing:    'border-box',
          }}
        />
      );
    }

    // ── Badge ─────────────────────────────────────────────────
    if (t === 'badge') {
      const bgs = {
        display:      'inline-block',
        padding:      '3px 10px',
        background:   el.bgColor      || '#cba6f7',
        color:        el.color        || '#ffffff',
        fontSize:     (el.fontSize    || 12) + 'px',
        fontWeight:   el.fontWeight   || 'bold',
        borderRadius: (el.borderRadius || 20) + 'px',
      };
      if (editing) {
        return (
          <input
            autoFocus
            value={el.text || ''}
            onChange={e => update(el.id, { text: e.target.value })}
            onBlur={() => setEditingId(null)}
            onClick={e => e.stopPropagation()}
            onMouseDown={e => e.stopPropagation()}
            style={{ ...bgs, ...inlineBase, outline: '1px dashed rgba(255,255,255,0.6)', minWidth: 30 }}
          />
        );
      }
      return <span style={bgs}>{el.text}</span>;
    }

    // ── Kreis ─────────────────────────────────────────────────
    if (t === 'circle') {
      const size = (el.circleSize || 100) + 'px';
      const bw = el.borderWidth ?? 0;
      return (
        <div style={{
          width:        size,
          height:       size,
          background:   el.bgColor      || '#cba6f7',
          borderRadius: '50%',
          border:       bw > 0 ? `${bw}px ${el.borderStyle || 'solid'} ${el.borderColor || '#cccccc'}` : 'none',
          boxShadow:    el.boxShadow    || 'none',
        }} />
      );
    }

    return null;
  }

  return (
    <div
      className={className}
      style={posStyle}
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
    >
      {renderContent()}
    </div>
  );
}
