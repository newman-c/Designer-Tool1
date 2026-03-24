import { useRef, useEffect, useState } from "react";
import Element from "./Element";

const DEVICE_WIDTHS = { desktop: 900, tablet: 768, mobile: 375 };
const DEVICE_LABELS = {
  desktop: '🖥 Desktop – 900 px',
  tablet:  '📟 Tablet – 768 px',
  mobile:  '📱 Mobile – 375 px',
};

function elementBottom(el) {
  switch (el.type) {
    case 'image':     return el.y + (el.imgHeight     || 150);
    case 'container': return el.y + (el.boxHeight     || 120);
    case 'section':   return el.y + (el.sectionHeight || 180);
    case 'video':     return el.y + (el.videoHeight   || 225);
    case 'textarea':  return el.y + (el.textareaHeight || 110);
    case 'input':     return el.y + 36;
    case 'divider':   return el.y + 4;
    case 'heading1':  return el.y + (el.fontSize || 38) + 10;
    case 'heading2':  return el.y + (el.fontSize || 26) + 10;
    default:          return el.y + (el.fontSize || 16) + 16;
  }
}

export default function Canvas({
  elements,
  selectedId,
  editingId,
  setEditingId,
  select,
  update,
  deviceMode = 'desktop',
  showGrid   = true,
  gridSize   = 20,
  snapToGrid = true,
}) {
  const canvasWidth  = DEVICE_WIDTHS[deviceMode] || 900;
  const canvasHeight = Math.max(
    600,
    elements.length > 0 ? Math.max(...elements.map(elementBottom)) + 120 : 600
  );

  // ── Auto-Zoom: Canvas passt sich der verfügbaren Breite an ──
  const wrapperRef = useRef(null);
  const [scale, setScale]     = useState(1);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const obs = new ResizeObserver(() => {
      const avail = wrapperRef.current.clientWidth - 80; // 40px Padding jede Seite
      setScale(Math.min(1, avail / canvasWidth));
    });
    obs.observe(wrapperRef.current);
    return () => obs.disconnect();
  }, [canvasWidth]);

  const gridStyle = showGrid
    ? {
        backgroundImage: `
          linear-gradient(to right,  rgba(100,100,160,0.18) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(100,100,160,0.18) 1px, transparent 1px)
        `,
        backgroundSize: `${gridSize}px ${gridSize}px`,
      }
    : {};

  const visibleEls = elements.filter(e => e.visible !== false);

  function handleMouseDown(e) {
    if (e.target === e.currentTarget) {
      select(null);
      setEditingId(null);
    }
  }

  return (
    <main className="canvas-wrapper" ref={wrapperRef}>
      <div className="canvas-wrapper-inner">
        <div className="canvas-device-label">
          {DEVICE_LABELS[deviceMode]}
          {scale < 1 && (
            <span style={{ marginLeft: 8, color: '#cba6f7', fontWeight: 600 }}>
              {Math.round(scale * 100)} %
            </span>
          )}
        </div>

        {/* Äußerer Container übernimmt die skalierte Größe → kein Overflow */}
        <div style={{
          width:    canvasWidth  * scale + 'px',
          height:   canvasHeight * scale + 'px',
          position: 'relative',
          flexShrink: 0,
        }}>
          <div
            className="canvas"
            style={{
              width:           canvasWidth  + 'px',
              height:          canvasHeight + 'px',
              transform:       `scale(${scale})`,
              transformOrigin: 'top left',
              ...gridStyle,
            }}
            onMouseDown={handleMouseDown}
          >
            {elements.length === 0 && (
              <span className="canvas-hint">← Element aus der linken Leiste einfügen</span>
            )}
            {visibleEls.map(el => (
              <Element
                key={el.id}
                element={el}
                selected={el.id === selectedId}
                editing={el.id === editingId}
                setEditingId={setEditingId}
                select={select}
                update={update}
                snapToGrid={snapToGrid}
                gridSize={gridSize}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
