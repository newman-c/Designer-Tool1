export default function SeoPanel({ settings, onChange, onClose }) {
  function set(key, val) {
    onChange(s => ({ ...s, [key]: val }));
  }

  return (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-content" style={{ maxWidth: 520 }}>

        <div className="modal-header">
          <h2 className="modal-title">🔍 SEO-Einstellungen</h2>
          <button className="modal-close" onClick={onClose} title="Schließen">✕</button>
        </div>

        <div className="modal-body">

          {/* ── BASIS ─────────────────────────────── */}
          <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: '#cba6f7', margin: '4px 0 8px' }}>
            Basis
          </p>

          <div className="modal-field">
            <label className="modal-label">Seiten-Titel &lt;title&gt;</label>
            <input className="modal-input" type="text"
              value={settings.title || ''}
              onChange={e => set('title', e.target.value)}
              placeholder="Meine Website" />
          </div>

          <div className="modal-field">
            <label className="modal-label">
              Meta-Beschreibung
              <span style={{ marginLeft: 6, color: settings.description?.length > 160 ? '#f38ba8' : '#6c7086' }}>
                ({settings.description?.length || 0}/160)
              </span>
            </label>
            <textarea className="modal-input" rows={3}
              value={settings.description || ''}
              onChange={e => set('description', e.target.value)}
              placeholder="Kurze Beschreibung für Suchmaschinen (max. 160 Zeichen)…"
              style={{ resize: 'vertical' }} />
          </div>

          <div className="modal-field">
            <label className="modal-label">Keywords (kommagetrennt)</label>
            <input className="modal-input" type="text"
              value={settings.keywords || ''}
              onChange={e => set('keywords', e.target.value)}
              placeholder="design, website, tool, …" />
            <span style={{ fontSize: '0.65rem', color: '#6c7086' }}>
              Hinweis: Von Google nicht mehr direkt gewertet, für andere Suchmaschinen noch relevant.
            </span>
          </div>

          <div className="modal-field">
            <label className="modal-label">Robots-Direktive</label>
            <select className="modal-input"
              value={settings.robots || 'index, follow'}
              onChange={e => set('robots', e.target.value)}>
              <option value="index, follow">index, follow (Standard – empfohlen)</option>
              <option value="noindex, follow">noindex, follow (Seite nicht indexieren)</option>
              <option value="index, nofollow">index, nofollow (Links nicht folgen)</option>
              <option value="noindex, nofollow">noindex, nofollow (komplett sperren)</option>
            </select>
          </div>

          <div className="modal-field">
            <label className="modal-label">Canonical URL</label>
            <input className="modal-input" type="text"
              value={settings.canonical || ''}
              onChange={e => set('canonical', e.target.value)}
              placeholder="https://example.com/" />
          </div>

          <div className="modal-field">
            <label className="modal-label">Sprache (lang)</label>
            <select className="modal-input"
              value={settings.lang || 'de'}
              onChange={e => set('lang', e.target.value)}>
              <option value="de">Deutsch (de)</option>
              <option value="en">English (en)</option>
              <option value="fr">Français (fr)</option>
              <option value="es">Español (es)</option>
              <option value="it">Italiano (it)</option>
              <option value="tr">Türkçe (tr)</option>
              <option value="nl">Nederlands (nl)</option>
              <option value="pl">Polski (pl)</option>
            </select>
          </div>

          {/* ── OPEN GRAPH ────────────────────────── */}
          <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: '#cba6f7', margin: '16px 0 8px' }}>
            Open Graph (Facebook / WhatsApp / LinkedIn)
          </p>

          <div className="modal-field">
            <label className="modal-label">OG-Titel</label>
            <input className="modal-input" type="text"
              value={settings.ogTitle || ''}
              onChange={e => set('ogTitle', e.target.value)}
              placeholder="Titel für Social-Media-Vorschau" />
          </div>

          <div className="modal-field">
            <label className="modal-label">OG-Beschreibung</label>
            <input className="modal-input" type="text"
              value={settings.ogDescription || ''}
              onChange={e => set('ogDescription', e.target.value)}
              placeholder="Beschreibung für Social-Media-Vorschau" />
          </div>

          <div className="modal-field">
            <label className="modal-label">OG-Bild URL</label>
            <input className="modal-input" type="text"
              value={settings.ogImage || ''}
              onChange={e => set('ogImage', e.target.value)}
              placeholder="https://example.com/preview.jpg" />
          </div>

          {/* ── TWITTER CARDS ─────────────────────── */}
          <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: '#cba6f7', margin: '16px 0 8px' }}>
            Twitter / X Cards
          </p>

          <div className="modal-field">
            <label className="modal-label">Card-Typ</label>
            <select className="modal-input"
              value={settings.twitterCard || 'summary_large_image'}
              onChange={e => set('twitterCard', e.target.value)}>
              <option value="summary_large_image">summary_large_image (groß, empfohlen)</option>
              <option value="summary">summary (klein)</option>
              <option value="app">app (App-Karte)</option>
            </select>
          </div>

          <div className="modal-field">
            <label className="modal-label">Twitter-Titel</label>
            <input className="modal-input" type="text"
              value={settings.twitterTitle || ''}
              onChange={e => set('twitterTitle', e.target.value)}
              placeholder="Titel für Twitter/X-Vorschau" />
          </div>

          <div className="modal-field">
            <label className="modal-label">Twitter-Beschreibung</label>
            <input className="modal-input" type="text"
              value={settings.twitterDescription || ''}
              onChange={e => set('twitterDescription', e.target.value)}
              placeholder="Beschreibung für Twitter/X-Vorschau" />
          </div>

          <div className="modal-field">
            <label className="modal-label">Twitter-Bild URL</label>
            <input className="modal-input" type="text"
              value={settings.twitterImage || ''}
              onChange={e => set('twitterImage', e.target.value)}
              placeholder="https://example.com/twitter-preview.jpg" />
          </div>

          {/* ── STRUCTURED DATA / JSON-LD ─────────── */}
          <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: '#cba6f7', margin: '16px 0 8px' }}>
            Structured Data / JSON-LD Schema
          </p>

          <div className="modal-field">
            <label className="modal-label">Schema-Typ</label>
            <select className="modal-input"
              value={settings.jsonLdType || ''}
              onChange={e => set('jsonLdType', e.target.value)}>
              <option value="">Kein Schema</option>
              <option value="WebSite">WebSite</option>
              <option value="Organization">Organization (Unternehmen)</option>
              <option value="Person">Person</option>
              <option value="LocalBusiness">LocalBusiness (Lokales Geschäft)</option>
              <option value="Article">Article (Artikel / Blog)</option>
              <option value="Product">Product (Produkt)</option>
            </select>
          </div>

          {settings.jsonLdType && (
            <>
              <div className="modal-field">
                <label className="modal-label">Name</label>
                <input className="modal-input" type="text"
                  value={settings.jsonLdName || ''}
                  onChange={e => set('jsonLdName', e.target.value)}
                  placeholder={settings.jsonLdType === 'Person' ? 'Max Mustermann' : 'Mein Unternehmen'} />
              </div>

              <div className="modal-field">
                <label className="modal-label">Beschreibung</label>
                <input className="modal-input" type="text"
                  value={settings.jsonLdDescription || ''}
                  onChange={e => set('jsonLdDescription', e.target.value)}
                  placeholder="Kurze Beschreibung…" />
              </div>

              <div className="modal-field">
                <label className="modal-label">URL</label>
                <input className="modal-input" type="text"
                  value={settings.jsonLdUrl || ''}
                  onChange={e => set('jsonLdUrl', e.target.value)}
                  placeholder="https://example.com" />
              </div>

              {/* JSON-LD Vorschau */}
              <div className="modal-field">
                <label className="modal-label">Vorschau (wird in &lt;head&gt; eingefügt)</label>
                <pre style={{
                  background: '#1e1e2e', border: '1px solid #313244', borderRadius: 6,
                  padding: '8px 10px', fontSize: '0.65rem', color: '#a6e3a1',
                  overflowX: 'auto', margin: 0, lineHeight: 1.5,
                }}>{JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': settings.jsonLdType,
                  ...(settings.jsonLdName        && { name:        settings.jsonLdName }),
                  ...(settings.jsonLdDescription && { description: settings.jsonLdDescription }),
                  ...(settings.jsonLdUrl         && { url:         settings.jsonLdUrl }),
                }, null, 2)}</pre>
              </div>
            </>
          )}

        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Schließen</button>
        </div>

      </div>
    </div>
  );
}
