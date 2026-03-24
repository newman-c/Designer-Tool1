/**
 * HTML-Sonderzeichen escapen
 */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

/**
 * Alle 13 Elementtypen → HTML-String
 */
function elementToHtml(el) {
  const base = `position:absolute;left:${el.x}px;top:${el.y}px;`;
  const t = el.type;

  if (t === 'text') {
    return `  <p style="${base}color:${esc(el.color)};font-size:${el.fontSize || 16}px;font-weight:${el.fontWeight || 'normal'};margin:0">${esc(el.text)}</p>`;
  }

  if (t === 'heading1') {
    return `  <h1 style="${base}color:${esc(el.color)};font-size:${el.fontSize || 38}px;font-weight:${el.fontWeight || 'bold'};margin:0">${esc(el.text)}</h1>`;
  }

  if (t === 'heading2') {
    return `  <h2 style="${base}color:${esc(el.color)};font-size:${el.fontSize || 26}px;font-weight:${el.fontWeight || 'bold'};margin:0">${esc(el.text)}</h2>`;
  }

  if (t === 'button') {
    return `  <button style="${base}color:${esc(el.color)};font-size:${el.fontSize || 14}px;font-weight:${el.fontWeight || 'normal'};background:${esc(el.bgColor || '#4a90d9')};border:none;border-radius:${el.borderRadius || 6}px;padding:8px 20px;cursor:pointer">${esc(el.text)}</button>`;
  }

  if (t === 'link') {
    return `  <a href="${esc(el.href || '#')}" style="${base}color:${esc(el.color)};font-size:${el.fontSize || 16}px;font-weight:${el.fontWeight || 'normal'};text-decoration:underline">${esc(el.text)}</a>`;
  }

  if (t === 'image') {
    if (!el.src) return `  <!-- Bild ohne URL ausgelassen -->`;
    return `  <img src="${esc(el.src)}" alt="${esc(el.alt || '')}" style="${base}width:${el.imgWidth || 200}px;height:${el.imgHeight || 150}px;display:block" />`;
  }

  if (t === 'container') {
    return `  <div style="${base}width:${el.boxWidth || 200}px;height:${el.boxHeight || 120}px;background:${esc(el.bgColor || '#f0f0f8')};border-radius:${el.borderRadius || 0}px"></div>`;
  }

  if (t === 'divider') {
    return `  <hr style="${base}width:${el.dividerWidth || 200}px;border:none;border-top:${el.dividerThickness || 2}px solid ${esc(el.color || '#cccccc')}" />`;
  }

  if (t === 'section') {
    return `  <section style="${base}width:${el.sectionWidth || 680}px;height:${el.sectionHeight || 180}px;background:${esc(el.bgColor || '#f8f9fa')};border-radius:${el.borderRadius || 0}px"></section>`;
  }

  if (t === 'video') {
    if (!el.src) return `  <!-- Video ohne URL ausgelassen -->`;
    return `  <iframe src="${esc(el.src)}" style="${base}width:${el.videoWidth || 400}px;height:${el.videoHeight || 225}px;border:none" title="Video" allowfullscreen></iframe>`;
  }

  if (t === 'input') {
    return `  <input type="text" placeholder="${esc(el.placeholder || '')}" style="${base}width:${el.inputWidth || 220}px;background:${esc(el.bgColor || '#ffffff')};border:1px solid ${esc(el.borderColor || '#cccccc')};border-radius:4px;padding:7px 10px;font-size:0.9rem" />`;
  }

  if (t === 'textarea') {
    return `  <textarea placeholder="${esc(el.placeholder || '')}" style="${base}width:${el.textareaWidth || 260}px;height:${el.textareaHeight || 110}px;background:${esc(el.bgColor || '#ffffff')};border:1px solid ${esc(el.borderColor || '#cccccc')};border-radius:4px;padding:7px 10px;font-size:0.9rem;resize:none"></textarea>`;
  }

  if (t === 'badge') {
    return `  <span style="${base}display:inline-block;padding:3px 10px;background:${esc(el.bgColor || '#cba6f7')};color:${esc(el.color || '#ffffff')};font-size:${el.fontSize || 12}px;font-weight:${el.fontWeight || 'bold'};border-radius:${el.borderRadius || 20}px">${esc(el.text)}</span>`;
  }

  return '';
}

/**
 * Exportiert alle sichtbaren Elemente als vollständige HTML-Datei
 * inkl. SEO-Meta-Tags und löst einen Browser-Download aus.
 *
 * @param {Array}  elements    - Nur sichtbare Elemente
 * @param {Object} seoSettings - SEO-Einstellungen (title, description, ogTitle, …)
 */
export function exportHtml(elements, seoSettings = {}) {
  const {
    title              = 'Meine Website',
    description        = '',
    keywords           = '',
    robots             = 'index, follow',
    ogTitle            = '',
    ogDescription      = '',
    ogImage            = '',
    canonical          = '',
    lang               = 'de',
    twitterCard        = '',
    twitterTitle       = '',
    twitterDescription = '',
    twitterImage       = '',
    jsonLdType         = '',
    jsonLdName         = '',
    jsonLdDescription  = '',
    jsonLdUrl          = '',
  } = seoSettings;

  const body = elements.map(elementToHtml).filter(Boolean).join('\n');

  // JSON-LD Structured Data
  const jsonLdBlock = jsonLdType
    ? `  <script type="application/ld+json">\n${JSON.stringify({
        '@context': 'https://schema.org',
        '@type':    jsonLdType,
        ...(jsonLdName        && { name:        jsonLdName }),
        ...(jsonLdDescription && { description: jsonLdDescription }),
        ...(jsonLdUrl         && { url:         jsonLdUrl }),
      }, null, 2)}\n  </script>`
    : '';

  const metaTags = [
    description        && `  <meta name="description"         content="${esc(description)}" />`,
    keywords           && `  <meta name="keywords"            content="${esc(keywords)}" />`,
    `  <meta name="robots"              content="${esc(robots)}" />`,
    // Open Graph
    ogTitle            && `  <meta property="og:type"         content="website" />`,
    ogTitle            && `  <meta property="og:title"        content="${esc(ogTitle)}" />`,
    ogDescription      && `  <meta property="og:description"  content="${esc(ogDescription)}" />`,
    ogImage            && `  <meta property="og:image"        content="${esc(ogImage)}" />`,
    canonical          && `  <meta property="og:url"          content="${esc(canonical)}" />`,
    // Twitter / X Cards
    twitterCard        && `  <meta name="twitter:card"        content="${esc(twitterCard)}" />`,
    twitterTitle       && `  <meta name="twitter:title"       content="${esc(twitterTitle)}" />`,
    twitterDescription && `  <meta name="twitter:description" content="${esc(twitterDescription)}" />`,
    twitterImage       && `  <meta name="twitter:image"       content="${esc(twitterImage)}" />`,
    canonical          && `  <link rel="canonical" href="${esc(canonical)}" />`,
    jsonLdBlock,
  ].filter(Boolean).join('\n');

  const html = `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
${metaTags ? metaTags + '\n' : ''}  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; }
    .page { position: relative; width: 900px; min-height: 600px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="page">
${body}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'meine-website.html';
  a.click();
  URL.revokeObjectURL(url);
}
