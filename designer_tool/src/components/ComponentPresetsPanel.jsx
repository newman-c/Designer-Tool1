const PRESETS = [
  {
    name: 'Hero Section',
    icon: '🦸',
    elements: [
      { type: 'section',  x: 20,  y: 20,  bgColor: '#1a1a2e', sectionWidth: 640, sectionHeight: 260, borderRadius: 8 },
      { type: 'heading1', x: 60,  y: 55,  text: 'Willkommen auf meiner Website', color: '#ffffff',  fontSize: 34, fontWeight: 'bold' },
      { type: 'text',     x: 60,  y: 112, text: 'Hier steht Ihre überzeugende Unterzeile.', color: '#aaaacc', fontSize: 16, fontWeight: 'normal' },
      { type: 'button',   x: 60,  y: 162, text: 'Jetzt starten →', color: '#ffffff', bgColor: '#cba6f7', borderRadius: 8, fontSize: 14, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Feature-Karte',
    icon: '🗂',
    elements: [
      { type: 'container', x: 20, y: 20, bgColor: '#181825', boxWidth: 260, boxHeight: 160, borderRadius: 10 },
      { type: 'heading2',  x: 40, y: 42, text: 'Feature Titel', color: '#cba6f7', fontSize: 20, fontWeight: 'bold' },
      { type: 'text',      x: 40, y: 80, text: 'Kurze Beschreibung des Features hier einfügen.', color: '#cdd6f4', fontSize: 14, fontWeight: 'normal' },
    ],
  },
  {
    name: 'CTA-Block',
    icon: '📢',
    elements: [
      { type: 'heading2', x: 20, y: 20,  text: 'Bereit loszulegen?', color: '#cba6f7', fontSize: 28, fontWeight: 'bold' },
      { type: 'text',     x: 20, y: 68,  text: 'Jetzt kostenlos registrieren und durchstarten.', color: '#cdd6f4', fontSize: 15, fontWeight: 'normal' },
      { type: 'button',   x: 20, y: 110, text: 'Kostenlos starten', color: '#1e1e2e', bgColor: '#a6e3a1', borderRadius: 6, fontSize: 14, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Kontaktformular',
    icon: '📬',
    elements: [
      { type: 'heading2', x: 20, y: 20,  text: 'Kontakt',          color: '#cba6f7', fontSize: 24, fontWeight: 'bold' },
      { type: 'input',    x: 20, y: 68,  placeholder: 'Ihr Name',         inputWidth: 280, bgColor: '#1e1e2e', borderColor: '#313244' },
      { type: 'input',    x: 20, y: 112, placeholder: 'E-Mail-Adresse',   inputWidth: 280, bgColor: '#1e1e2e', borderColor: '#313244' },
      { type: 'textarea', x: 20, y: 156, placeholder: 'Ihre Nachricht…', textareaWidth: 280, textareaHeight: 100, bgColor: '#1e1e2e', borderColor: '#313244' },
      { type: 'button',   x: 20, y: 272, text: 'Nachricht senden', color: '#ffffff', bgColor: '#4a90d9', borderRadius: 6, fontSize: 14, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Navigation',
    icon: '🧭',
    elements: [
      { type: 'section',  x: 0,   y: 0,  bgColor: '#181825', sectionWidth: 900, sectionHeight: 56, borderRadius: 0 },
      { type: 'heading2', x: 20,  y: 14, text: 'Meine Seite',  color: '#cba6f7', fontSize: 20, fontWeight: 'bold' },
      { type: 'link',     x: 260, y: 19, text: 'Home',        color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#' },
      { type: 'link',     x: 318, y: 19, text: 'Über uns',    color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#' },
      { type: 'link',     x: 398, y: 19, text: 'Kontakt',     color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#' },
      { type: 'button',   x: 800, y: 12, text: 'Login',       color: '#ffffff', bgColor: '#cba6f7', borderRadius: 6, fontSize: 13, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Preis-Karte',
    icon: '💰',
    elements: [
      { type: 'container', x: 20, y: 20,  bgColor: '#1e1e2e', boxWidth: 220, boxHeight: 300, borderRadius: 12 },
      { type: 'badge',     x: 80, y: 42,  text: 'Beliebt', color: '#ffffff', bgColor: '#cba6f7', fontSize: 11, fontWeight: 'bold', borderRadius: 20 },
      { type: 'heading2',  x: 44, y: 82,  text: 'Pro',    color: '#cba6f7', fontSize: 26, fontWeight: 'bold' },
      { type: 'heading1',  x: 44, y: 118, text: '29 €',   color: '#cdd6f4', fontSize: 32, fontWeight: 'bold' },
      { type: 'text',      x: 44, y: 166, text: 'pro Monat', color: '#6c7086', fontSize: 12, fontWeight: 'normal' },
      { type: 'divider',   x: 44, y: 194, color: '#313244', dividerWidth: 132, dividerThickness: 1 },
      { type: 'button',    x: 44, y: 268, text: 'Plan wählen', color: '#1e1e2e', bgColor: '#cba6f7', borderRadius: 8, fontSize: 13, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Team-Karte',
    icon: '👤',
    elements: [
      { type: 'container', x: 20, y: 20, bgColor: '#181825', boxWidth: 180, boxHeight: 240, borderRadius: 10 },
      { type: 'image',     x: 50, y: 40, src: '', alt: 'Profilbild', imgWidth: 120, imgHeight: 120 },
      { type: 'heading2',  x: 40, y: 174, text: 'Max Mustermann', color: '#cdd6f4', fontSize: 15, fontWeight: 'bold' },
      { type: 'text',      x: 40, y: 200, text: 'Designer',       color: '#6c7086', fontSize: 13, fontWeight: 'normal' },
    ],
  },
  {
    name: 'Info-Banner',
    icon: '📌',
    elements: [
      { type: 'section', x: 20, y: 20, bgColor: '#f38ba8', sectionWidth: 580, sectionHeight: 60, borderRadius: 8 },
      { type: 'badge',   x: 40, y: 38, text: 'Neu',  color: '#ffffff', bgColor: '#1e1e2e', fontSize: 11, fontWeight: 'bold', borderRadius: 20 },
      { type: 'text',    x: 100, y: 38, text: 'Wichtige Ankündigung – Hier klicken für mehr Infos.', color: '#1e1e2e', fontSize: 14, fontWeight: 'bold' },
    ],
  },
];

export default function ComponentPresetsPanel({ addPreset }) {
  return (
    <div>
      <p className="panel-title">Komponenten-Presets</p>
      <div className="preset-list">
        {PRESETS.map(preset => (
          <button
            key={preset.name}
            className="preset-item"
            onClick={() => addPreset(preset.elements)}
            title={`"${preset.name}" einfügen`}
          >
            <span className="preset-icon">{preset.icon}</span>
            <span>{preset.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
