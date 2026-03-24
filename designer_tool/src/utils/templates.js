// ─────────────────────────────────────────────────────────────
//  templates.js – Alle verfügbaren Seiten-Templates
// ─────────────────────────────────────────────────────────────

// ── 1. LANDING PAGE ─────────────────────────────────────────
const landingElements = [
  // Navigation
  { id: 101, type: 'section',   x: 0,   y: 0,    bgColor: '#181825', sectionWidth: 900, sectionHeight: 56, borderRadius: 0, visible: true, locked: false },
  { id: 102, type: 'heading2',  x: 24,  y: 14,   text: 'Meine Website', color: '#cba6f7', fontSize: 20, fontWeight: 'bold', visible: true, locked: false },
  { id: 103, type: 'link',      x: 280, y: 19,   text: 'Home',     color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#', visible: true, locked: false },
  { id: 104, type: 'link',      x: 340, y: 19,   text: 'Features', color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#features', visible: true, locked: false },
  { id: 105, type: 'link',      x: 418, y: 19,   text: 'Kontakt',  color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#contact', visible: true, locked: false },
  { id: 106, type: 'button',    x: 800, y: 12,   text: 'Starten',  color: '#ffffff', bgColor: '#cba6f7', fontSize: 13, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  // Hero
  { id: 110, type: 'section',   x: 0,   y: 60,   bgColor: '#1a1a2e', sectionWidth: 900, sectionHeight: 320, borderRadius: 0, visible: true, locked: false },
  { id: 111, type: 'badge',     x: 80,  y: 100,  text: '✨ Neu in 2025', color: '#ffffff', bgColor: '#cba6f7', fontSize: 12, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 112, type: 'heading1',  x: 80,  y: 136,  text: 'Erstelle deine Website in Minuten', color: '#ffffff', fontSize: 40, fontWeight: 'bold', visible: true, locked: false },
  { id: 113, type: 'text',      x: 80,  y: 200,  text: 'Mit unserem intuitiven Designer gestaltest du professionelle Websites ohne Programmierkenntnisse.', color: '#aaaacc', fontSize: 15, fontWeight: 'normal', visible: true, locked: false },
  { id: 114, type: 'button',    x: 80,  y: 248,  text: 'Kostenlos starten →', color: '#1e1e2e', bgColor: '#a6e3a1', fontSize: 15, fontWeight: 'normal', borderRadius: 8, visible: true, locked: false },
  { id: 115, type: 'link',      x: 272, y: 255,  text: 'Demo ansehen', color: '#89dceb', fontSize: 14, fontWeight: 'normal', href: '#demo', visible: true, locked: false },
  // Features
  { id: 120, type: 'divider',   x: 60,  y: 405,  color: '#313244', dividerWidth: 780, dividerThickness: 1, visible: true, locked: false },
  { id: 121, type: 'heading2',  x: 80,  y: 430,  text: 'Unsere Features', color: '#cba6f7', fontSize: 30, fontWeight: 'bold', visible: true, locked: false },
  { id: 122, type: 'text',      x: 80,  y: 476,  text: 'Alles was du brauchst, um großartige Websites zu erstellen.', color: '#6c7086', fontSize: 15, fontWeight: 'normal', visible: true, locked: false },
  { id: 130, type: 'container', x: 80,  y: 520,  bgColor: '#181825', boxWidth: 240, boxHeight: 160, borderRadius: 10, visible: true, locked: false },
  { id: 131, type: 'heading2',  x: 100, y: 540,  text: '🎨 Drag & Drop', color: '#cba6f7', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  { id: 132, type: 'text',      x: 100, y: 576,  text: 'Elemente einfach platzieren und anpassen.', color: '#cdd6f4', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 133, type: 'container', x: 340, y: 520,  bgColor: '#181825', boxWidth: 240, boxHeight: 160, borderRadius: 10, visible: true, locked: false },
  { id: 134, type: 'heading2',  x: 360, y: 540,  text: '📱 Responsive', color: '#89dceb', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  { id: 135, type: 'text',      x: 360, y: 576,  text: 'Vorschau für Desktop, Tablet & Mobil.', color: '#cdd6f4', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 136, type: 'container', x: 600, y: 520,  bgColor: '#181825', boxWidth: 240, boxHeight: 160, borderRadius: 10, visible: true, locked: false },
  { id: 137, type: 'heading2',  x: 620, y: 540,  text: '⬇ HTML-Export', color: '#a6e3a1', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  { id: 138, type: 'text',      x: 620, y: 576,  text: 'Sauberen HTML-Code mit einem Klick.', color: '#cdd6f4', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  // Kontaktformular
  { id: 150, type: 'divider',   x: 60,  y: 720,  color: '#313244', dividerWidth: 780, dividerThickness: 1, visible: true, locked: false },
  { id: 151, type: 'heading2',  x: 80,  y: 748,  text: 'Kontakt aufnehmen', color: '#cba6f7', fontSize: 28, fontWeight: 'bold', visible: true, locked: false },
  { id: 152, type: 'input',     x: 80,  y: 796,  placeholder: 'Ihr Name',          inputWidth: 340, bgColor: '#1e1e2e', borderColor: '#313244', visible: true, locked: false },
  { id: 153, type: 'input',     x: 80,  y: 840,  placeholder: 'E-Mail-Adresse',    inputWidth: 340, bgColor: '#1e1e2e', borderColor: '#313244', inputType: 'email', visible: true, locked: false },
  { id: 154, type: 'textarea',  x: 80,  y: 884,  placeholder: 'Ihre Nachricht…',   textareaWidth: 340, textareaHeight: 120, bgColor: '#1e1e2e', borderColor: '#313244', visible: true, locked: false },
  { id: 155, type: 'button',    x: 80,  y: 1016, text: 'Nachricht senden',          color: '#ffffff', bgColor: '#4a90d9', fontSize: 14, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  { id: 160, type: 'image',     x: 500, y: 748,  src: '', alt: 'Kontakt',           imgWidth: 280, imgHeight: 280, visible: true, locked: false },
];

// ── 2. PORTFOLIO ─────────────────────────────────────────────
const portfolioElements = [
  // Header
  { id: 201, type: 'section',   x: 0,   y: 0,    bgColor: '#0f0f1a', sectionWidth: 900, sectionHeight: 60, borderRadius: 0, visible: true, locked: false },
  { id: 202, type: 'heading2',  x: 30,  y: 16,   text: 'Max Müller', color: '#f5c2e7', fontSize: 22, fontWeight: 'bold', visible: true, locked: false },
  { id: 203, type: 'link',      x: 580, y: 21,   text: 'Projekte',    color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#projekte', visible: true, locked: false },
  { id: 204, type: 'link',      x: 660, y: 21,   text: 'Über mich',   color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#ueber', visible: true, locked: false },
  { id: 205, type: 'link',      x: 760, y: 21,   text: 'Kontakt',     color: '#cdd6f4', fontSize: 14, fontWeight: 'normal', href: '#kontakt', visible: true, locked: false },
  // Hero
  { id: 210, type: 'section',   x: 0,   y: 60,   bgColor: '#13131f', sectionWidth: 900, sectionHeight: 300, borderRadius: 0, visible: true, locked: false },
  { id: 211, type: 'text',      x: 60,  y: 100,  text: 'Hallo, ich bin', color: '#a6adc8', fontSize: 16, fontWeight: 'normal', visible: true, locked: false },
  { id: 212, type: 'heading1',  x: 60,  y: 124,  text: 'Max Müller', color: '#f5c2e7', fontSize: 52, fontWeight: 'bold', visible: true, locked: false },
  { id: 213, type: 'heading2',  x: 60,  y: 196,  text: 'UI/UX Designer & Frontend-Entwickler', color: '#89b4fa', fontSize: 22, fontWeight: 'normal', visible: true, locked: false },
  { id: 214, type: 'text',      x: 60,  y: 240,  text: 'Ich gestalte digitale Erlebnisse, die Menschen begeistern.', color: '#a6adc8', fontSize: 15, fontWeight: 'normal', visible: true, locked: false },
  { id: 215, type: 'button',    x: 60,  y: 280,  text: 'Projekte ansehen', color: '#13131f', bgColor: '#f5c2e7', fontSize: 14, fontWeight: 'bold', borderRadius: 24, visible: true, locked: false },
  { id: 216, type: 'button',    x: 220, y: 280,  text: 'Kontakt aufnehmen', color: '#f5c2e7', bgColor: 'transparent', fontSize: 14, fontWeight: 'normal', borderRadius: 24, visible: true, locked: false },
  { id: 217, type: 'image',     x: 600, y: 80,   src: '', alt: 'Profilbild', imgWidth: 240, imgHeight: 240, visible: true, locked: false },
  // Projekte
  { id: 220, type: 'divider',   x: 40,  y: 390,  color: '#313244', dividerWidth: 820, dividerThickness: 1, visible: true, locked: false },
  { id: 221, type: 'heading2',  x: 60,  y: 415,  text: 'Meine Projekte', color: '#f5c2e7', fontSize: 32, fontWeight: 'bold', visible: true, locked: false },
  { id: 222, type: 'container', x: 60,  y: 470,  bgColor: '#1e1e2e', boxWidth: 260, boxHeight: 200, borderRadius: 12, visible: true, locked: false },
  { id: 223, type: 'image',     x: 60,  y: 470,  src: '', alt: 'Projekt 1', imgWidth: 260, imgHeight: 120, visible: true, locked: false },
  { id: 224, type: 'heading2',  x: 76,  y: 602,  text: 'Projekt Alpha', color: '#cdd6f4', fontSize: 16, fontWeight: 'bold', visible: true, locked: false },
  { id: 225, type: 'text',      x: 76,  y: 626,  text: 'React · TypeScript · Figma', color: '#6c7086', fontSize: 12, fontWeight: 'normal', visible: true, locked: false },
  { id: 226, type: 'container', x: 340, y: 470,  bgColor: '#1e1e2e', boxWidth: 260, boxHeight: 200, borderRadius: 12, visible: true, locked: false },
  { id: 227, type: 'image',     x: 340, y: 470,  src: '', alt: 'Projekt 2', imgWidth: 260, imgHeight: 120, visible: true, locked: false },
  { id: 228, type: 'heading2',  x: 356, y: 602,  text: 'Projekt Beta', color: '#cdd6f4', fontSize: 16, fontWeight: 'bold', visible: true, locked: false },
  { id: 229, type: 'text',      x: 356, y: 626,  text: 'Node.js · PostgreSQL · CSS', color: '#6c7086', fontSize: 12, fontWeight: 'normal', visible: true, locked: false },
  { id: 230, type: 'container', x: 620, y: 470,  bgColor: '#1e1e2e', boxWidth: 240, boxHeight: 200, borderRadius: 12, visible: true, locked: false },
  { id: 231, type: 'image',     x: 620, y: 470,  src: '', alt: 'Projekt 3', imgWidth: 240, imgHeight: 120, visible: true, locked: false },
  { id: 232, type: 'heading2',  x: 636, y: 602,  text: 'Projekt Gamma', color: '#cdd6f4', fontSize: 16, fontWeight: 'bold', visible: true, locked: false },
  { id: 233, type: 'text',      x: 636, y: 626,  text: 'Vue · Tailwind · Firebase', color: '#6c7086', fontSize: 12, fontWeight: 'normal', visible: true, locked: false },
  // Skills
  { id: 240, type: 'divider',   x: 40,  y: 700,  color: '#313244', dividerWidth: 820, dividerThickness: 1, visible: true, locked: false },
  { id: 241, type: 'heading2',  x: 60,  y: 725,  text: 'Skills', color: '#89b4fa', fontSize: 28, fontWeight: 'bold', visible: true, locked: false },
  { id: 242, type: 'badge',     x: 60,  y: 772,  text: 'React', color: '#fff', bgColor: '#4a90d9', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 243, type: 'badge',     x: 130, y: 772,  text: 'TypeScript', color: '#fff', bgColor: '#3178c6', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 244, type: 'badge',     x: 232, y: 772,  text: 'Figma', color: '#fff', bgColor: '#f24e1e', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 245, type: 'badge',     x: 300, y: 772,  text: 'Node.js', color: '#fff', bgColor: '#3c873a', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 246, type: 'badge',     x: 382, y: 772,  text: 'CSS / Tailwind', color: '#fff', bgColor: '#38bdf8', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
];

// ── 3. ONLINE SHOP ───────────────────────────────────────────
const shopElements = [
  // Header
  { id: 301, type: 'section',   x: 0,   y: 0,    bgColor: '#ffffff', sectionWidth: 900, sectionHeight: 64, borderRadius: 0, visible: true, locked: false },
  { id: 302, type: 'heading2',  x: 30,  y: 18,   text: '🛍 MyShop', color: '#1a1a2e', fontSize: 22, fontWeight: 'bold', visible: true, locked: false },
  { id: 303, type: 'link',      x: 400, y: 23,   text: 'Neu eingetroffen', color: '#333', fontSize: 14, fontWeight: 'normal', href: '#neu', visible: true, locked: false },
  { id: 304, type: 'link',      x: 556, y: 23,   text: 'Sale',            color: '#e63946', fontSize: 14, fontWeight: 'bold', href: '#sale', visible: true, locked: false },
  { id: 305, type: 'link',      x: 614, y: 23,   text: 'Kategorien',      color: '#333', fontSize: 14, fontWeight: 'normal', href: '#kat', visible: true, locked: false },
  { id: 306, type: 'button',    x: 780, y: 16,   text: '🛒 Warenkorb (0)', color: '#fff', bgColor: '#1a1a2e', fontSize: 12, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  // Banner
  { id: 310, type: 'section',   x: 0,   y: 68,   bgColor: '#fef3c7', sectionWidth: 900, sectionHeight: 280, borderRadius: 0, visible: true, locked: false },
  { id: 311, type: 'badge',     x: 60,  y: 100,  text: '🔥 SALE – bis zu 50% Rabatt', color: '#7c2d12', bgColor: '#fde68a', fontSize: 13, fontWeight: 'bold', borderRadius: 20, visible: true, locked: false },
  { id: 312, type: 'heading1',  x: 60,  y: 138,  text: 'Sommer-Kollektion 2025', color: '#1c1917', fontSize: 38, fontWeight: 'bold', visible: true, locked: false },
  { id: 313, type: 'text',      x: 60,  y: 196,  text: 'Entdecke unsere neuesten Styles für jeden Anlass.', color: '#57534e', fontSize: 16, fontWeight: 'normal', visible: true, locked: false },
  { id: 314, type: 'button',    x: 60,  y: 240,  text: 'Jetzt shoppen →', color: '#fff', bgColor: '#e63946', fontSize: 15, fontWeight: 'bold', borderRadius: 8, visible: true, locked: false },
  { id: 315, type: 'image',     x: 540, y: 80,   src: '', alt: 'Banner-Bild', imgWidth: 320, imgHeight: 220, visible: true, locked: false },
  // Produktkarten
  { id: 320, type: 'heading2',  x: 60,  y: 385,  text: 'Beliebte Produkte', color: '#1a1a2e', fontSize: 26, fontWeight: 'bold', visible: true, locked: false },
  // Produkt 1
  { id: 321, type: 'container', x: 60,  y: 430,  bgColor: '#f9fafb', boxWidth: 200, boxHeight: 280, borderRadius: 12, visible: true, locked: false },
  { id: 322, type: 'image',     x: 60,  y: 430,  src: '', alt: 'Produkt 1', imgWidth: 200, imgHeight: 180, visible: true, locked: false },
  { id: 323, type: 'text',      x: 76,  y: 618,  text: 'T-Shirt Basic', color: '#1a1a2e', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 324, type: 'text',      x: 76,  y: 638,  text: '24,99 €', color: '#e63946', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 325, type: 'button',    x: 76,  y: 660,  text: '+ In den Warenkorb', color: '#fff', bgColor: '#1a1a2e', fontSize: 11, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  // Produkt 2
  { id: 326, type: 'container', x: 280, y: 430,  bgColor: '#f9fafb', boxWidth: 200, boxHeight: 280, borderRadius: 12, visible: true, locked: false },
  { id: 327, type: 'image',     x: 280, y: 430,  src: '', alt: 'Produkt 2', imgWidth: 200, imgHeight: 180, visible: true, locked: false },
  { id: 328, type: 'text',      x: 296, y: 618,  text: 'Hoodie Premium', color: '#1a1a2e', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 329, type: 'text',      x: 296, y: 638,  text: '59,99 €', color: '#e63946', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 330, type: 'button',    x: 296, y: 660,  text: '+ In den Warenkorb', color: '#fff', bgColor: '#1a1a2e', fontSize: 11, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  // Produkt 3
  { id: 331, type: 'container', x: 500, y: 430,  bgColor: '#f9fafb', boxWidth: 200, boxHeight: 280, borderRadius: 12, visible: true, locked: false },
  { id: 332, type: 'image',     x: 500, y: 430,  src: '', alt: 'Produkt 3', imgWidth: 200, imgHeight: 180, visible: true, locked: false },
  { id: 333, type: 'text',      x: 516, y: 618,  text: 'Sneaker Classic', color: '#1a1a2e', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 334, type: 'text',      x: 516, y: 638,  text: '89,99 €', color: '#e63946', fontSize: 14, fontWeight: 'bold', visible: true, locked: false },
  { id: 335, type: 'button',    x: 516, y: 660,  text: '+ In den Warenkorb', color: '#fff', bgColor: '#1a1a2e', fontSize: 11, fontWeight: 'normal', borderRadius: 6, visible: true, locked: false },
  // Newsletter
  { id: 340, type: 'section',   x: 0,   y: 760,  bgColor: '#1a1a2e', sectionWidth: 900, sectionHeight: 160, borderRadius: 0, visible: true, locked: false },
  { id: 341, type: 'heading2',  x: 60,  y: 790,  text: 'Newsletter – 10% Rabatt sichern!', color: '#fef3c7', fontSize: 22, fontWeight: 'bold', visible: true, locked: false },
  { id: 342, type: 'input',     x: 60,  y: 840,  placeholder: 'Deine E-Mail-Adresse', inputWidth: 320, bgColor: '#fff', borderColor: '#ddd', inputType: 'email', visible: true, locked: false },
  { id: 343, type: 'button',    x: 400, y: 840,  text: 'Anmelden', color: '#1a1a2e', bgColor: '#fde68a', fontSize: 14, fontWeight: 'bold', borderRadius: 6, visible: true, locked: false },
];

// ── 4. RESTAURANT ────────────────────────────────────────────
const restaurantElements = [
  // Header
  { id: 401, type: 'section',   x: 0,   y: 0,    bgColor: '#1c0a00', sectionWidth: 900, sectionHeight: 60, borderRadius: 0, visible: true, locked: false },
  { id: 402, type: 'heading2',  x: 30,  y: 15,   text: '🍽 Ristorante Bella', color: '#f4a261', fontSize: 22, fontWeight: 'bold', visible: true, locked: false },
  { id: 403, type: 'link',      x: 500, y: 20,   text: 'Speisekarte', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', href: '#karte', visible: true, locked: false },
  { id: 404, type: 'link',      x: 610, y: 20,   text: 'Über uns',    color: '#fde8d8', fontSize: 14, fontWeight: 'normal', href: '#ueber', visible: true, locked: false },
  { id: 405, type: 'button',    x: 760, y: 14,   text: 'Reservieren', color: '#1c0a00', bgColor: '#f4a261', fontSize: 13, fontWeight: 'bold', borderRadius: 6, visible: true, locked: false },
  // Hero-Bild
  { id: 410, type: 'image',     x: 0,   y: 64,   src: '', alt: 'Restaurant Atmosphäre', imgWidth: 900, imgHeight: 300, objectFit: 'cover', visible: true, locked: false },
  { id: 411, type: 'heading1',  x: 60,  y: 120,  text: 'Authentische Küche', color: '#ffffff', fontSize: 44, fontWeight: 'bold', visible: true, locked: false },
  { id: 412, type: 'text',      x: 60,  y: 186,  text: 'Erlebe Genussmomente, die du nie vergisst.', color: '#fde8d8', fontSize: 18, fontWeight: 'normal', visible: true, locked: false },
  { id: 413, type: 'button',    x: 60,  y: 236,  text: 'Tisch reservieren →', color: '#fff', bgColor: '#e76f51', fontSize: 16, fontWeight: 'bold', borderRadius: 8, visible: true, locked: false },
  // Speisekarte
  { id: 420, type: 'heading2',  x: 60,  y: 400,  text: 'Unsere Highlights', color: '#1c0a00', fontSize: 30, fontWeight: 'bold', visible: true, locked: false },
  { id: 421, type: 'divider',   x: 60,  y: 444,  color: '#f4a261', dividerWidth: 100, dividerThickness: 3, visible: true, locked: false },
  // Gerichte
  { id: 422, type: 'container', x: 60,  y: 468,  bgColor: '#fff8f3', boxWidth: 380, boxHeight: 100, borderRadius: 10, visible: true, locked: false },
  { id: 423, type: 'heading2',  x: 80,  y: 480,  text: '🍝 Spaghetti Carbonara', color: '#1c0a00', fontSize: 17, fontWeight: 'bold', visible: true, locked: false },
  { id: 424, type: 'text',      x: 80,  y: 510,  text: 'Speck · Pecorino · Eigelb · schwarzer Pfeffer', color: '#57534e', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 425, type: 'text',      x: 340, y: 490,  text: '14,90 €', color: '#e76f51', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  { id: 426, type: 'container', x: 60,  y: 588,  bgColor: '#fff8f3', boxWidth: 380, boxHeight: 100, borderRadius: 10, visible: true, locked: false },
  { id: 427, type: 'heading2',  x: 80,  y: 600,  text: '🍕 Pizza Margherita', color: '#1c0a00', fontSize: 17, fontWeight: 'bold', visible: true, locked: false },
  { id: 428, type: 'text',      x: 80,  y: 630,  text: 'Tomatensoße · Büffelmozzarella · Basilikum', color: '#57534e', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 429, type: 'text',      x: 340, y: 610,  text: '12,50 €', color: '#e76f51', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  { id: 430, type: 'container', x: 60,  y: 708,  bgColor: '#fff8f3', boxWidth: 380, boxHeight: 100, borderRadius: 10, visible: true, locked: false },
  { id: 431, type: 'heading2',  x: 80,  y: 720,  text: '🥩 Bistecca Fiorentina', color: '#1c0a00', fontSize: 17, fontWeight: 'bold', visible: true, locked: false },
  { id: 432, type: 'text',      x: 80,  y: 750,  text: 'T-Bone Steak · Rosmarin · Olivenöl', color: '#57534e', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 433, type: 'text',      x: 340, y: 730,  text: '32,00 €', color: '#e76f51', fontSize: 18, fontWeight: 'bold', visible: true, locked: false },
  // Öffnungszeiten
  { id: 440, type: 'section',   x: 500, y: 460,  bgColor: '#1c0a00', sectionWidth: 360, sectionHeight: 380, borderRadius: 12, visible: true, locked: false },
  { id: 441, type: 'heading2',  x: 530, y: 490,  text: '⏰ Öffnungszeiten', color: '#f4a261', fontSize: 20, fontWeight: 'bold', visible: true, locked: false },
  { id: 442, type: 'text',      x: 530, y: 530,  text: 'Mo – Fr:  12:00 – 14:30', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', visible: true, locked: false },
  { id: 443, type: 'text',      x: 530, y: 558,  text: '          18:00 – 23:00', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', visible: true, locked: false },
  { id: 444, type: 'text',      x: 530, y: 586,  text: 'Sa – So:  12:00 – 24:00', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', visible: true, locked: false },
  { id: 445, type: 'divider',   x: 530, y: 622,  color: '#f4a261', dividerWidth: 290, dividerThickness: 1, visible: true, locked: false },
  { id: 446, type: 'text',      x: 530, y: 640,  text: '📍 Via Roma 12, Berlin', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', visible: true, locked: false },
  { id: 447, type: 'text',      x: 530, y: 668,  text: '📞 030 / 123 456 78', color: '#fde8d8', fontSize: 14, fontWeight: 'normal', visible: true, locked: false },
  { id: 448, type: 'button',    x: 530, y: 720,  text: 'Tisch reservieren', color: '#1c0a00', bgColor: '#f4a261', fontSize: 14, fontWeight: 'bold', borderRadius: 8, visible: true, locked: false },
];

// ── 5. BLOG / NEWS ────────────────────────────────────────────
const blogElements = [
  // Header
  { id: 501, type: 'section',   x: 0,   y: 0,    bgColor: '#ffffff', sectionWidth: 900, sectionHeight: 60, borderRadius: 0, visible: true, locked: false },
  { id: 502, type: 'heading2',  x: 30,  y: 16,   text: '✍ TechBlog', color: '#6d28d9', fontSize: 22, fontWeight: 'bold', visible: true, locked: false },
  { id: 503, type: 'link',      x: 500, y: 21,   text: 'Tech',       color: '#374151', fontSize: 14, fontWeight: 'normal', href: '#tech', visible: true, locked: false },
  { id: 504, type: 'link',      x: 558, y: 21,   text: 'Design',     color: '#374151', fontSize: 14, fontWeight: 'normal', href: '#design', visible: true, locked: false },
  { id: 505, type: 'link',      x: 630, y: 21,   text: 'Business',   color: '#374151', fontSize: 14, fontWeight: 'normal', href: '#business', visible: true, locked: false },
  { id: 506, type: 'input',     x: 720, y: 15,   placeholder: 'Suchen…', inputWidth: 160, bgColor: '#f3f4f6', borderColor: '#d1d5db', visible: true, locked: false },
  // Hauptartikel
  { id: 510, type: 'image',     x: 0,   y: 64,   src: '', alt: 'Titelbild', imgWidth: 900, imgHeight: 260, objectFit: 'cover', visible: true, locked: false },
  { id: 511, type: 'badge',     x: 60,  y: 360,  text: 'FEATURED', color: '#fff', bgColor: '#6d28d9', fontSize: 11, fontWeight: 'bold', borderRadius: 4, visible: true, locked: false },
  { id: 512, type: 'heading1',  x: 60,  y: 392,  text: 'Die Zukunft des Webdesigns: KI & No-Code', color: '#111827', fontSize: 34, fontWeight: 'bold', visible: true, locked: false },
  { id: 513, type: 'text',      x: 60,  y: 448,  text: 'Von Max Müller · 12. März 2025 · 8 Min. Lesezeit', color: '#6b7280', fontSize: 13, fontWeight: 'normal', visible: true, locked: false },
  { id: 514, type: 'text',      x: 60,  y: 476,  text: 'Wie künstliche Intelligenz und No-Code-Tools die Art und Weise verändern, wie wir Websites bauen – und was das für Entwickler bedeutet.', color: '#374151', fontSize: 15, fontWeight: 'normal', visible: true, locked: false },
  { id: 515, type: 'link',      x: 60,  y: 528,  text: 'Artikel lesen →', color: '#6d28d9', fontSize: 14, fontWeight: 'bold', href: '#artikel', visible: true, locked: false },
  { id: 516, type: 'divider',   x: 40,  y: 570,  color: '#e5e7eb', dividerWidth: 820, dividerThickness: 1, visible: true, locked: false },
  // 3 Artikel-Karten
  { id: 520, type: 'heading2',  x: 60,  y: 596,  text: 'Weitere Artikel', color: '#111827', fontSize: 24, fontWeight: 'bold', visible: true, locked: false },
  // Artikel 1
  { id: 521, type: 'container', x: 60,  y: 640,  bgColor: '#f9fafb', boxWidth: 260, boxHeight: 200, borderRadius: 10, visible: true, locked: false },
  { id: 522, type: 'image',     x: 60,  y: 640,  src: '', alt: 'Artikel 1', imgWidth: 260, imgHeight: 120, visible: true, locked: false },
  { id: 523, type: 'badge',     x: 76,  y: 770,  text: 'DESIGN', color: '#fff', bgColor: '#f59e0b', fontSize: 10, fontWeight: 'bold', borderRadius: 4, visible: true, locked: false },
  { id: 524, type: 'text',      x: 76,  y: 794,  text: 'Farben richtig einsetzen im UI', color: '#1f2937', fontSize: 13, fontWeight: 'bold', visible: true, locked: false },
  { id: 525, type: 'text',      x: 76,  y: 816,  text: '5 Min. · 8. März 2025', color: '#9ca3af', fontSize: 11, fontWeight: 'normal', visible: true, locked: false },
  // Artikel 2
  { id: 526, type: 'container', x: 340, y: 640,  bgColor: '#f9fafb', boxWidth: 260, boxHeight: 200, borderRadius: 10, visible: true, locked: false },
  { id: 527, type: 'image',     x: 340, y: 640,  src: '', alt: 'Artikel 2', imgWidth: 260, imgHeight: 120, visible: true, locked: false },
  { id: 528, type: 'badge',     x: 356, y: 770,  text: 'TECH', color: '#fff', bgColor: '#3b82f6', fontSize: 10, fontWeight: 'bold', borderRadius: 4, visible: true, locked: false },
  { id: 529, type: 'text',      x: 356, y: 794,  text: 'React vs. Vue: Was ist besser?', color: '#1f2937', fontSize: 13, fontWeight: 'bold', visible: true, locked: false },
  { id: 530, type: 'text',      x: 356, y: 816,  text: '7 Min. · 5. März 2025', color: '#9ca3af', fontSize: 11, fontWeight: 'normal', visible: true, locked: false },
  // Artikel 3
  { id: 531, type: 'container', x: 620, y: 640,  bgColor: '#f9fafb', boxWidth: 240, boxHeight: 200, borderRadius: 10, visible: true, locked: false },
  { id: 532, type: 'image',     x: 620, y: 640,  src: '', alt: 'Artikel 3', imgWidth: 240, imgHeight: 120, visible: true, locked: false },
  { id: 533, type: 'badge',     x: 636, y: 770,  text: 'BUSINESS', color: '#fff', bgColor: '#10b981', fontSize: 10, fontWeight: 'bold', borderRadius: 4, visible: true, locked: false },
  { id: 534, type: 'text',      x: 636, y: 794,  text: 'Freelancer: Stundensatz berechnen', color: '#1f2937', fontSize: 13, fontWeight: 'bold', visible: true, locked: false },
  { id: 535, type: 'text',      x: 636, y: 816,  text: '4 Min. · 1. März 2025', color: '#9ca3af', fontSize: 11, fontWeight: 'normal', visible: true, locked: false },
];

// ── TEMPLATES-REGISTER ────────────────────────────────────────
export const TEMPLATES = [
  {
    id: 'landing',
    name: 'Landing Page',
    icon: '🚀',
    description: 'Hero, Features, Kontaktformular – ideal für Produktseiten.',
    elements: landingElements,
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    icon: '🎨',
    description: 'Projekte, Skills & Kontakt – für Kreative und Entwickler.',
    elements: portfolioElements,
  },
  {
    id: 'shop',
    name: 'Online Shop',
    icon: '🛒',
    description: 'Produktkarten, Banner & Newsletter – für E-Commerce.',
    elements: shopElements,
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    icon: '🍽',
    description: 'Speisekarte, Öffnungszeiten & Reservierungsformular.',
    elements: restaurantElements,
  },
  {
    id: 'blog',
    name: 'Blog / News',
    icon: '✍',
    description: 'Artikel-Karten, Kategorien & Suchfeld.',
    elements: blogElements,
  },
];

// Rückwärtskompatibilität
export const landingTemplate = landingElements;
