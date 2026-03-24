import { useState, useRef, useEffect } from "react";
import Canvas from "./components/Canvas";
import LeftPanel from "./panels/LeftPanel";
import RightPanel from "./panels/RightPanel";
import SeoPanel from "./components/SeoPanel";
import GlobalStylesPanel from "./components/GlobalStylesPanel";
import LangSwitcher from "./components/LangSwitcher";
import { exportHtml } from "./utils/exportHtml";
import { TEMPLATES, landingTemplate } from "./utils/templates";
import "./App.css";

// ── Standardwerte je Element-Typ ────────────────────────────
const ELEMENT_DEFAULTS = {
  text:      { text: 'Neuer Text',        color: '#000000', fontSize: 16, fontWeight: 'normal' },
  heading1:  { text: 'Überschrift 1',     color: '#111111', fontSize: 38, fontWeight: 'bold'   },
  heading2:  { text: 'Überschrift 2',     color: '#222222', fontSize: 26, fontWeight: 'bold'   },
  button:    { text: 'Button',            color: '#ffffff', fontSize: 14, fontWeight: 'normal',
               bgColor: '#4a90d9', borderRadius: 6 },
  link:      { text: 'Link-Text',         color: '#0066cc', fontSize: 16, fontWeight: 'normal',
               href: 'https://' },
  image:     { src: '', alt: 'Bild',      imgWidth: 200, imgHeight: 150 },
  container: { bgColor: '#f0f0f8',        boxWidth: 200, boxHeight: 120, borderRadius: 4 },
  divider:   { color: '#cccccc',          dividerWidth: 200, dividerThickness: 2 },
  section:   { bgColor: '#f8f9fa',        sectionWidth: 680, sectionHeight: 180, borderRadius: 0 },
  video:     { src: '',                   videoWidth: 400, videoHeight: 225 },
  input:     { placeholder: 'Eingabe…',   inputWidth: 220, bgColor: '#ffffff', borderColor: '#cccccc' },
  textarea:  { placeholder: 'Nachricht…', textareaWidth: 260, textareaHeight: 110,
               bgColor: '#ffffff', borderColor: '#cccccc' },
  badge:     { text: 'Neu',              color: '#ffffff', bgColor: '#cba6f7',
               fontSize: 12, fontWeight: 'bold', borderRadius: 20 },
  circle:    { bgColor: '#cba6f7', circleSize: 100 },
};

export default function App() {
  // ── Basis-State ─────────────────────────────────────────────
  const [elements,   setElements]   = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [toast,      setToast]      = useState(null);
  const [editingId,  setEditingId]  = useState(null);

  // ── UI-State ────────────────────────────────────────────────
  const [leftTab,          setLeftTab]          = useState('elements');
  const [deviceMode,       setDeviceMode]       = useState('desktop');
  const [showGrid,         setShowGrid]         = useState(true);
  const [snapToGrid,       setSnapToGrid]       = useState(true);
  const [showSeoPanel,     setShowSeoPanel]     = useState(false);
  const [showGlobalStyles, setShowGlobalStyles] = useState(false);
  const [leftCollapsed,    setLeftCollapsed]    = useState(false);
  const [rightCollapsed,   setRightCollapsed]   = useState(false);
  const gridSize = 20;

  // ── Projekt-Erweiterungen ───────────────────────────────────
  const [seoSettings, setSeoSettings] = useState({
    title: 'Meine Website', description: '', ogTitle: '',
    ogDescription: '', ogImage: '', canonical: '', lang: 'de',
    keywords: '', robots: 'index, follow',
    twitterCard: 'summary_large_image', twitterTitle: '', twitterDescription: '', twitterImage: '',
    jsonLdType: '', jsonLdName: '', jsonLdDescription: '', jsonLdUrl: '',
  });
  const [globalColors, setGlobalColors] = useState([
    '#cba6f7', '#4a90d9', '#f38ba8', '#a6e3a1', '#fab387', '#89dceb',
  ]);

  // ── Refs (Stale-Closure-Schutz für Keyboard-Handler) ────────
  const undoStack     = useRef([]);
  const toastTimer    = useRef(null);
  const elementsRef   = useRef(elements);
  const selectedIdRef = useRef(selectedId);
  elementsRef.current   = elements;
  selectedIdRef.current = selectedId;

  // ── Toast ───────────────────────────────────────────────────
  function showToast(msg, isError = false) {
    setToast({ msg, isError });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }

  // ── Undo ────────────────────────────────────────────────────
  function snapshot(els) {
    undoStack.current.push(JSON.stringify(els));
    if (undoStack.current.length > 30) undoStack.current.shift();
  }

  function undoAction() {
    if (undoStack.current.length === 0) {
      showToast('Nichts zum Rückgängigmachen.', true); return;
    }
    setElements(JSON.parse(undoStack.current.pop()));
    setSelectedId(null);
    showToast('Rückgängig ✓');
  }

  // ── Element hinzufügen ──────────────────────────────────────
  function addElement(type) {
    const current = elementsRef.current;
    snapshot(current);
    const el = {
      id: Date.now(), type,
      x: 60 + Math.floor(Math.random() * 200),
      y: 60 + Math.floor(Math.random() * 160),
      visible: true, locked: false,
      ...ELEMENT_DEFAULTS[type],
    };
    setElements([...current, el]);
    setSelectedId(el.id);
  }

  // ── Element aktualisieren ───────────────────────────────────
  function updateElement(id, updates) {
    setElements(prev => prev.map(el => el.id === id ? { ...el, ...updates } : el));
  }

  // ── Element löschen ─────────────────────────────────────────
  function deleteSelected() {
    const selId = selectedIdRef.current;
    const els   = elementsRef.current;
    if (!selId) { showToast('Kein Element ausgewählt.', true); return; }
    snapshot(els);
    setElements(els.filter(e => e.id !== selId));
    setSelectedId(null);
    showToast('Element gelöscht.');
  }

  // ── Element duplizieren ─────────────────────────────────────
  function duplicateSelected() {
    const selId = selectedIdRef.current;
    const els   = elementsRef.current;
    if (!selId) { showToast('Kein Element ausgewählt.', true); return; }
    snapshot(els);
    const src = els.find(e => e.id === selId);
    if (!src) return;
    const copy = { ...src, id: Date.now(), x: src.x + 20, y: src.y + 20 };
    setElements([...els, copy]);
    setSelectedId(copy.id);
    showToast('Dupliziert ✓');
  }

  // ── Canvas leeren ───────────────────────────────────────────
  function clearCanvas() {
    const els = elementsRef.current;
    if (els.length === 0) { showToast('Canvas ist bereits leer.', true); return; }
    if (!window.confirm('Alle Elemente wirklich löschen?')) return;
    snapshot(els);
    setElements([]);
    setSelectedId(null);
    showToast('Canvas geleert.');
  }

  // ── Speichern / Laden ───────────────────────────────────────
  function saveProject() {
    const data = { version: 2, elements: elementsRef.current, seoSettings, globalColors };
    localStorage.setItem('website-designer-project', JSON.stringify(data));
    showToast('Projekt gespeichert ✓');
  }

  function loadProject() {
    const raw = localStorage.getItem('website-designer-project');
    if (!raw) { showToast('Kein gespeichertes Projekt gefunden.', true); return; }
    snapshot(elementsRef.current);
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      setElements(data); // Rückwärtskompatibilität
    } else {
      setElements(data.elements || []);
      if (data.seoSettings)  setSeoSettings(s => ({ ...s, ...data.seoSettings }));
      if (data.globalColors) setGlobalColors(data.globalColors);
    }
    setSelectedId(null);
    showToast('Projekt geladen ✓');
  }

  // ── Template laden ──────────────────────────────────────────
  function loadTemplate(templateId = 'landing') {
    const tpl = TEMPLATES.find(t => t.id === templateId);
    if (!tpl) return;
    if (elementsRef.current.length > 0 && !window.confirm(`Template "${tpl.name}" laden? Aktuelle Elemente werden ersetzt.`)) return;
    snapshot(elementsRef.current);
    setElements(tpl.elements);
    setSelectedId(null);
    showToast(`Template "${tpl.name}" geladen ✓`);
  }

  // ── HTML Export (nur sichtbare Elemente) ────────────────────
  function handleExport() {
    const visible = elementsRef.current.filter(e => e.visible !== false);
    if (visible.length === 0) {
      showToast('Keine sichtbaren Elemente vorhanden.', true); return;
    }
    exportHtml(visible, seoSettings);
    showToast('HTML-Datei wird heruntergeladen ✓');
  }

  // ── Ebenen-Operationen ──────────────────────────────────────
  function toggleVisibility(id) {
    setElements(prev =>
      prev.map(el => el.id === id ? { ...el, visible: el.visible === false ? true : false } : el)
    );
  }

  function toggleLock(id) {
    setElements(prev =>
      prev.map(el => el.id === id ? { ...el, locked: !el.locked } : el)
    );
  }

  function moveLayerUp(id) {
    const els = elementsRef.current;
    const idx = els.findIndex(e => e.id === id);
    if (idx >= els.length - 1) return;
    snapshot(els);
    const next = [...els];
    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
    setElements(next);
  }

  function moveLayerDown(id) {
    const els = elementsRef.current;
    const idx = els.findIndex(e => e.id === id);
    if (idx <= 0) return;
    snapshot(els);
    const next = [...els];
    [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
    setElements(next);
  }

  // ── Preset einfügen ─────────────────────────────────────────
  function addPreset(presetElements) {
    snapshot(elementsRef.current);
    const offset = Date.now();
    const newEls = presetElements.map((el, i) => ({
      ...el, id: offset + i, visible: true, locked: false,
    }));
    setElements([...elementsRef.current, ...newEls]);
    showToast('Preset eingefügt ✓');
  }

  // ── Tastaturkürzel ──────────────────────────────────────────
  useEffect(() => {
    function handleKeyDown(e) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'Delete' || e.key === 'Backspace') deleteSelected();
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undoAction(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); duplicateSelected(); }
      if (e.key === 'Escape') { setSelectedId(null); setEditingId(null); }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectedElement = elements.find(e => e.id === selectedId) ?? null;

  return (
    <div className="app">

      {/* ═══ KOPFZEILE ═══════════════════════════════════════ */}
      <header className="app-header">
        <span className="app-logo">🎨</span>
        <h1 className="app-title">Website Designer</h1>

        {/* Geräte-Vorschau */}
        <div className="device-bar">
          {[
            { key: 'desktop', icon: '🖥',  label: '900' },
            { key: 'tablet',  icon: '📟', label: '768' },
            { key: 'mobile',  icon: '📱', label: '375' },
          ].map(d => (
            <button
              key={d.key}
              className={`device-btn${deviceMode === d.key ? ' active' : ''}`}
              onClick={() => setDeviceMode(d.key)}
              title={`${d.key} (${d.label}px)`}
            >
              {d.icon} <span>{d.label}px</span>
            </button>
          ))}
        </div>

        <button className={`header-btn${showGrid ? ' active' : ''}`}
          onClick={() => setShowGrid(g => !g)} title="Raster ein/aus">
          ⊞ Raster
        </button>
        <button className={`header-btn${snapToGrid ? ' active' : ''}`}
          onClick={() => setSnapToGrid(s => !s)} title="Am Raster einrasten">
          🧲 Snap
        </button>

        {/* Globale Farben – klicken kopiert den Hex-Wert */}
        <div className="global-colors">
          {globalColors.map((c, i) => (
            <div key={i} className="global-color-dot" style={{ background: c }}
              title={`Farbe kopieren: ${c}`}
              onClick={() => { navigator.clipboard?.writeText(c); showToast(`${c} kopiert ✓`); }}
            />
          ))}
          <button className="header-btn" onClick={() => setShowGlobalStyles(true)}
            title="Globale Farben bearbeiten">✏</button>
        </div>

        <button className="header-btn" onClick={() => setShowSeoPanel(true)}
          title="SEO-Einstellungen">
          🔍 SEO
        </button>

        <LangSwitcher />
      </header>

      {/* ═══ HAUPTBEREICH ════════════════════════════════════ */}
      <div className="app-body">
        <LeftPanel
          leftTab={leftTab} setLeftTab={setLeftTab}
          addElement={addElement}
          duplicateSelected={duplicateSelected}
          undoAction={undoAction}
          deleteSelected={deleteSelected}
          clearCanvas={clearCanvas}
          exportHtml={handleExport}
          saveProject={saveProject}
          loadProject={loadProject}
          loadTemplate={loadTemplate}
          elements={elements}
          selectedId={selectedId}
          selectElement={setSelectedId}
          toggleVisibility={toggleVisibility}
          toggleLock={toggleLock}
          moveLayerUp={moveLayerUp}
          moveLayerDown={moveLayerDown}
          addPreset={addPreset}
          collapsed={leftCollapsed}
          setCollapsed={setLeftCollapsed}
        />

        <Canvas
          elements={elements}
          selectedId={selectedId}
          editingId={editingId}
          setEditingId={setEditingId}
          select={setSelectedId}
          update={updateElement}
          deviceMode={deviceMode}
          showGrid={showGrid}
          gridSize={gridSize}
          snapToGrid={snapToGrid}
        />

        <RightPanel
          element={selectedElement}
          update={updateElement}
          deleteSelected={deleteSelected}
          toggleVisibility={toggleVisibility}
          toggleLock={toggleLock}
          globalColors={globalColors}
          collapsed={rightCollapsed}
          setCollapsed={setRightCollapsed}
        />
      </div>

      {/* ═══ MODALS ══════════════════════════════════════════ */}
      {showSeoPanel && (
        <SeoPanel settings={seoSettings} onChange={setSeoSettings}
          onClose={() => setShowSeoPanel(false)} />
      )}
      {showGlobalStyles && (
        <GlobalStylesPanel colors={globalColors} onChange={setGlobalColors}
          onClose={() => setShowGlobalStyles(false)} />
      )}

      {/* ═══ TOAST ═══════════════════════════════════════════ */}
      {toast && (
        <div className={`toast-msg${toast.isError ? ' toast-error' : ''}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
