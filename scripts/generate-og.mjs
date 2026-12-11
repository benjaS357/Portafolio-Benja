// Genera la imagen Open Graph (1200x630) en public/og-image.png
// usando sharp y el logo oficial de MastersLogic (src/assets/logo.png).
// Uso: node scripts/generate-og.mjs
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const logoPath = path.join(root, 'src', 'assets', 'logo.png')
const outPath = path.join(root, 'public', 'og-image.png')

const W = 1200
const H = 630

const tags = ['Python', 'Django', 'Vue.js', 'Flutter', 'SAP B1', 'n8n', 'IA']
let tagX = 64
const tagElements = tags.map((label) => {
  const width = Math.round(label.length * 9.6 + 28)
  const el = `
    <g transform="translate(${tagX}, 508)">
      <rect width="${width}" height="38" rx="19" fill="rgba(148,163,184,0.10)" stroke="rgba(148,163,184,0.26)" stroke-width="1"/>
      <text x="${width / 2}" y="24" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="14" font-weight="600" fill="#CBD5E1">${label}</text>
    </g>
  `
  tagX += width + 9
  return el
}).join('')

const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow1" cx="14%" cy="10%" r="55%">
      <stop offset="0%" stop-color="#2563EB" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#090C12" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="90%" cy="92%" r="52%">
      <stop offset="0%" stop-color="#818CF8" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#090C12" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
    <linearGradient id="topBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="50%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="rgba(148,163,184,0.16)"/>
    </pattern>
  </defs>

  <!-- Fondo base -->
  <rect width="${W}" height="${H}" fill="#090C12"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <rect width="${W}" height="${H}" fill="url(#glow1)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <!-- Barra superior sutil de acento -->
  <rect x="0" y="0" width="${W}" height="5" fill="url(#topBar)"/>

  <!-- Marco interno sutil -->
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1.2"/>

  <!-- Cabecera de marca (espacio para logo compuesto en 64, 68) -->
  <rect x="64" y="66" width="60" height="60" rx="16" fill="#101520" stroke="rgba(96,165,250,0.42)" stroke-width="1.5"/>
  <text x="142" y="94" font-family="'Segoe UI', Arial, sans-serif" font-size="26" font-weight="700" fill="#F4F6FA" letter-spacing="-0.5">MastersLogic</text>
  <text x="142" y="118" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="600" fill="#60A5FA" letter-spacing="1.6">ENGINEERING &amp; SOFTWARE STUDIO</text>

  <!-- Pill de disponibilidad -->
  <g transform="translate(64, 158)">
    <rect width="272" height="34" rx="17" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.38)" stroke-width="1"/>
    <circle cx="20" cy="17" r="5" fill="#10B981"/>
    <text x="36" y="22" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="600" fill="#34D399" letter-spacing="0.4">AVAILABLE · CARACAS / REMOTE</text>
  </g>

  <!-- Titular principal -->
  <text x="64" y="264" font-family="'Segoe UI', Arial, sans-serif" font-size="60" font-weight="800" fill="#F4F6FA" letter-spacing="-1.6">Benjamín Velazco</text>
  <text x="64" y="318" font-family="'Segoe UI', Arial, sans-serif" font-size="34" font-weight="700" fill="url(#accentText)" letter-spacing="-0.6">Full Stack, Automatización &amp; IA</text>

  <!-- Descripcion -->
  <text x="64" y="376" font-family="'Segoe UI', Arial, sans-serif" font-size="21" font-weight="400" fill="#C5CEDE">Software a medida que automatiza y escala operaciones</text>
  <text x="64" y="408" font-family="'Segoe UI', Arial, sans-serif" font-size="21" font-weight="400" fill="#C5CEDE">reales: APIs, SAP Business One, flujos n8n y agentes IA.</text>

  <!-- Linea divisoria -->
  <line x1="64" y1="478" x2="700" y2="478" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>

  <!-- Chips de stack -->
  ${tagElements}

  <!-- Tarjeta derecha estilo Studio Card -->
  <g transform="translate(744, 78)">
    <rect width="392" height="474" rx="24" fill="#101520" stroke="rgba(148,163,184,0.24)" stroke-width="1.4"/>

    <!-- Header ventana -->
    <circle cx="28" cy="30" r="6" fill="#EF4444" fill-opacity="0.88"/>
    <circle cx="48" cy="30" r="6" fill="#F59E0B" fill-opacity="0.88"/>
    <circle cx="68" cy="30" r="6" fill="#10B981" fill-opacity="0.88"/>
    <text x="196" y="35" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="13" fill="#8895AC">masterslogic.config.ts</text>
    <rect x="330" y="18" width="42" height="24" rx="12" fill="rgba(96,165,250,0.14)" stroke="rgba(96,165,250,0.38)" stroke-width="1"/>
    <text x="351" y="34" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="11" font-weight="700" fill="#60A5FA">ES/EN</text>
    <line x1="20" y1="56" x2="372" y2="56" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>

    <!-- Bloque de codigo -->
    <rect x="20" y="76" width="352" height="246" rx="14" fill="#06080D" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
    <text x="38" y="112" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#818CF8" font-weight="700">export const</tspan><tspan fill="#F4F6FA" font-weight="700"> engineer</tspan><tspan fill="#94A3B8"> = {</tspan></text>
    <text x="54" y="146" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#60A5FA">brand</tspan><tspan fill="#94A3B8">: </tspan><tspan fill="#10B981">'MastersLogic'</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="54" y="180" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#60A5FA">stack</tspan><tspan fill="#94A3B8">: [</tspan><tspan fill="#10B981">'Python'</tspan><tspan fill="#94A3B8">, </tspan><tspan fill="#10B981">'Django'</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="122" y="208" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#10B981">'Vue'</tspan><tspan fill="#94A3B8">, </tspan><tspan fill="#10B981">'Flutter'</tspan><tspan fill="#94A3B8">],</tspan></text>
    <text x="54" y="242" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#60A5FA">enterprise</tspan><tspan fill="#94A3B8">: [</tspan><tspan fill="#10B981">'SAP B1'</tspan><tspan fill="#94A3B8">, </tspan><tspan fill="#10B981">'n8n'</tspan><tspan fill="#94A3B8">],</tspan></text>
    <text x="54" y="276" xml:space="preserve" font-family="Consolas, 'Courier New', monospace" font-size="15"><tspan fill="#60A5FA">ai</tspan><tspan fill="#94A3B8">: [</tspan><tspan fill="#10B981">'Gemini'</tspan><tspan fill="#94A3B8">, </tspan><tspan fill="#10B981">'Claude'</tspan><tspan fill="#94A3B8">]</tspan></text>
    <text x="38" y="306" font-family="Consolas, 'Courier New', monospace" font-size="15" fill="#94A3B8">}</text>

    <!-- 3 metricas -->
    <g transform="translate(20, 344)">
      <rect x="0" y="0" width="110" height="106" rx="14" fill="rgba(148,163,184,0.07)" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
      <text x="55" y="54" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="30" font-weight="800" fill="#F4F6FA">75+</text>
      <text x="55" y="82" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="12" fill="#8895AC">Proyectos</text>

      <rect x="121" y="0" width="110" height="106" rx="14" fill="rgba(148,163,184,0.07)" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
      <text x="176" y="54" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="30" font-weight="800" fill="#F4F6FA">3+</text>
      <text x="176" y="82" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="12" fill="#8895AC">Años Exp.</text>

      <rect x="242" y="0" width="110" height="106" rx="14" fill="rgba(148,163,184,0.07)" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
      <text x="297" y="54" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="30" font-weight="800" fill="#60A5FA">B2+</text>
      <text x="297" y="82" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="12" fill="#8895AC">English</text>
    </g>
  </g>
</svg>
`

// Convierte el fondo negro del logo blanco-sobre-negro en transparencia limpia
const { data: rawLogo, info: logoInfo } = await sharp(logoPath)
  .resize(46, 46, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 } })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

for (let i = 0; i < rawLogo.length; i += 4) {
  const lum = Math.max(rawLogo[i], rawLogo[i + 1], rawLogo[i + 2])
  const origAlpha = rawLogo[i + 3]
  rawLogo[i] = 244
  rawLogo[i + 1] = 246
  rawLogo[i + 2] = 250
  rawLogo[i + 3] = Math.round((lum * origAlpha) / 255)
}

const logoBuffer = await sharp(rawLogo, {
  raw: { width: logoInfo.width, height: logoInfo.height, channels: 4 }
})
  .png()
  .toBuffer()

await sharp(Buffer.from(svg))
  .composite([{ input: logoBuffer, left: 71, top: 73 }])
  .png({ compressionLevel: 9, palette: false })
  .toFile(outPath)

console.log(`OG image generada en ${outPath} (${W}x${H})`)
