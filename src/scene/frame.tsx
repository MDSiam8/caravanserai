/**
 * The illuminated page's furniture: the interlace frame, the corner
 * rosettes, and the small brass lamp. Ported from the Scribe's Road design
 * source; the band art is inline SVG turned into data URIs so the page
 * ships self-contained.
 */

function uri(svg: string): string {
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/\(/g, '%28').replace(/\)/g, '%29') + '")'
}

const bandH =
  "<svg xmlns='http://www.w3.org/2000/svg' width='48' height='22' viewBox='0 0 48 22'>" +
  "<path d='M0 11 C 12 -7, 36 29, 48 11' fill='none' stroke='#4d3a14' stroke-width='5.4'/>" +
  "<path d='M0 11 C 12 29, 36 -7, 48 11' fill='none' stroke='#4d3a14' stroke-width='5.4'/>" +
  "<path d='M0 11 C 12 -7, 36 29, 48 11' fill='none' stroke='#c99b45' stroke-width='2.2'/>" +
  "<path d='M0 11 C 12 29, 36 -7, 48 11' fill='none' stroke='#a37c31' stroke-width='2.2'/>" +
  "<circle cx='24' cy='11' r='1.9' fill='#f0dda6'/><circle cx='0' cy='11' r='1.9' fill='#f0dda6'/><circle cx='48' cy='11' r='1.9' fill='#f0dda6'/></svg>"

const bandV =
  "<svg xmlns='http://www.w3.org/2000/svg' width='22' height='48' viewBox='0 0 22 48'>" +
  "<path d='M11 0 C -7 12, 29 36, 11 48' fill='none' stroke='#4d3a14' stroke-width='5.4'/>" +
  "<path d='M11 0 C 29 12, -7 36, 11 48' fill='none' stroke='#4d3a14' stroke-width='5.4'/>" +
  "<path d='M11 0 C -7 12, 29 36, 11 48' fill='none' stroke='#c99b45' stroke-width='2.2'/>" +
  "<path d='M11 0 C 29 12, -7 36, 11 48' fill='none' stroke='#a37c31' stroke-width='2.2'/>" +
  "<circle cx='11' cy='24' r='1.9' fill='#f0dda6'/><circle cx='11' cy='0' r='1.9' fill='#f0dda6'/><circle cx='11' cy='48' r='1.9' fill='#f0dda6'/></svg>"

const rosette =
  "<svg xmlns='http://www.w3.org/2000/svg' width='58' height='58' viewBox='0 0 60 60'>" +
  "<g fill='none' stroke='#4d3a14' stroke-width='4.6'><rect x='15' y='15' width='30' height='30'/><rect x='15' y='15' width='30' height='30' transform='rotate(45 30 30)'/></g>" +
  "<g fill='none' stroke='#c99b45' stroke-width='1.9'><rect x='15' y='15' width='30' height='30'/><rect x='15' y='15' width='30' height='30' transform='rotate(45 30 30)'/></g>" +
  "<circle cx='30' cy='30' r='7.5' fill='#101733'/><circle cx='30' cy='30' r='5.2' fill='#a8432b' stroke='#e8d194' stroke-width='1.4'/></svg>"

export const BAND_H = uri(bandH)
export const BAND_V = uri(bandV)
export const ROSETTE = uri(rosette)

/**
 * The interlace frame around a manuscript panel. `full` adds the vertical
 * bands and corner rosettes (the hero page); section panels carry only the
 * top and bottom bands, as in the design source.
 */
export function MsFrame({ full = false }: { full?: boolean }) {
  return (
    <div className="ms-frame" aria-hidden="true">
      <div className="band b-top" style={{ backgroundImage: BAND_H }} />
      <div className="band b-bottom" style={{ backgroundImage: BAND_H }} />
      {full && (
        <>
          <div className="band b-left" style={{ backgroundImage: BAND_V }} />
          <div className="band b-right" style={{ backgroundImage: BAND_V }} />
          <div className="rosette r-tl" style={{ backgroundImage: ROSETTE }} />
          <div className="rosette r-tr" style={{ backgroundImage: ROSETTE }} />
          <div className="rosette r-bl" style={{ backgroundImage: ROSETTE }} />
          <div className="rosette r-br" style={{ backgroundImage: ROSETTE }} />
        </>
      )}
    </div>
  )
}

/** The small brass lamp resting at the page's top edge. */
export function Lamp() {
  return (
    <svg className="lamp" viewBox="0 0 150 92" aria-hidden="true">
      <defs>
        <radialGradient id="sr-fl" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#fff3cf" />
          <stop offset="45%" stopColor="#ffca6e" />
          <stop offset="100%" stopColor="#e0741f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sr-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c5d24" />
          <stop offset="38%" stopColor="#caa251" />
          <stop offset="62%" stopColor="#5c451b" />
          <stop offset="100%" stopColor="#2c2009" />
        </linearGradient>
      </defs>
      <g className="flame-halo">
        <ellipse cx="118" cy="34" rx="26" ry="30" fill="url(#sr-fl)" opacity="0.85" />
      </g>
      <path d="M118 22 C 113 30 112 36 118 42 C 124 36 123 29 118 22 Z" fill="#ffdf9a" />
      <path d="M118 28 C 115.5 32 115.5 36 118 39.5 C 120.5 36 120.5 31.5 118 28 Z" fill="#fff6dd" />
      <path
        d="M30 56 C 30 46 44 40 64 40 C 82 40 95 45 100 51 L 112 44 C 116 42 121 44 120 48 L 112 55 C 108 62 96 70 66 70 C 44 70 30 64 30 56 Z"
        fill="url(#sr-brass)"
        stroke="#caa251"
        strokeWidth="1.4"
      />
      <path d="M30 55 C 20 50 16 52 14 57 C 12 62 18 66 28 62 Z" fill="#5c451b" stroke="#caa251" strokeWidth="1.2" />
      <ellipse cx="66" cy="41" rx="13" ry="4" fill="#33240d" stroke="#caa251" strokeWidth="1.2" />
      <path d="M52 70 L 80 70 L 84 78 C 74 82 58 82 48 78 Z" fill="#33240d" stroke="#8a6a2c" strokeWidth="1.2" />
      <ellipse cx="66" cy="81" rx="24" ry="4.5" fill="#221809" stroke="#8a6a2c" strokeWidth="1.2" />
    </svg>
  )
}

/** The reed qalam resting over the trace plate's corner. */
export function Pen() {
  return (
    <svg className="pen" viewBox="0 0 130 44" aria-hidden="true">
      <defs>
        <linearGradient id="sr-reed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5a3f1d" />
          <stop offset="35%" stopColor="#8a6636" />
          <stop offset="75%" stopColor="#6b4c22" />
          <stop offset="100%" stopColor="#433012" />
        </linearGradient>
      </defs>
      <path
        d="M14 30 L 96 16 C 104 15 112 16 118 19 L 126 23 L 116 26 C 108 28 100 28 92 27 L 15 34 Z"
        fill="url(#sr-reed)"
        stroke="#2c1e0a"
        strokeWidth="1"
      />
      <path d="M14 30 L 2 33 L 8 27 Z" fill="#1a1206" />
      <path d="M14 30 L 8 27 L 20 25 Z" fill="#3b2a10" />
      <line x1="96" y1="16" x2="95" y2="27" stroke="#2c1e0a" strokeWidth="1" />
    </svg>
  )
}

/** The vermilion diamond divider between manuscript passages. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="diamond" />
    </div>
  )
}
