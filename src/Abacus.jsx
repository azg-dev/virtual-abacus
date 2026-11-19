// Soroban-style abacus: 1 heaven bead (5) + 4 earth beads (1 each) per rod.
const ROD_W = 64
const H = 290
const BEAM_Y = 100
const PLACE_NAMES = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten thousands', 'Hundred thousands', 'Millions']

export function digitsToNumber(d) { return Number(d.join('') || 0) }
export function numberToDigits(n, rods) {
  return String(Math.max(0, n)).padStart(rods, '0').slice(-rods).split('').map(Number)
}

// digits: array, most significant first. onChange(newDigits) makes it interactive.
export default function Abacus({ digits, onChange, labels = true, showDigits = true, compact = false, highlight }) {
  const n = digits.length
  const width = n * ROD_W + 20
  const heightTotal = H + (labels ? 46 : 0) + (showDigits ? 26 : 0)
  const interactive = !!onChange

  const setDigit = (i, v) => {
    const next = digits.slice()
    next[i] = v
    onChange(next)
  }
  const clickHeaven = (i) => {
    const d = digits[i]
    setDigit(i, d >= 5 ? d - 5 : d + 5)
  }
  const clickEarth = (i, k) => {
    const d = digits[i]
    const heaven = d >= 5 ? 5 : 0
    const count = d % 5
    // k is 0..3 from the beam. Clicking an active bead lowers count to k, else raises to k+1.
    const newCount = count > k ? k : k + 1
    setDigit(i, heaven + newCount)
  }

  return (
    <svg
      className={'abacus' + (compact ? ' compact' : '')}
      viewBox={`0 0 ${width} ${heightTotal}`}
      role="img"
      aria-label={'Abacus showing ' + digitsToNumber(digits)}
    >
      <rect x="2" y="2" width={width - 4} height={H - 4} rx="14" fill="#8a5a2b" stroke="#4e3115" strokeWidth="4" />
      <rect x="10" y="10" width={width - 20} height={H - 20} rx="8" fill="#f6e7c8" />
      {digits.map((d, i) => {
        const cx = 10 + ROD_W * i + ROD_W / 2
        const place = n - 1 - i
        const heavenOn = d >= 5
        const count = d % 5
        return (
          <g key={i}>
            <line x1={cx} y1="10" x2={cx} y2={H - 10} stroke="#6b6b6b" strokeWidth="4" />
            {highlight === place && <rect x={cx - ROD_W / 2 + 2} y="10" width={ROD_W - 4} height={H - 20} fill="#ffd54a" opacity="0.25" />}
            <circle
              cx={cx}
              cy={heavenOn ? 80 : 34}
              r="0"
            />
            <Bead cx={cx} cy={heavenOn ? 82 : 32} on={heavenOn} heaven interactive={interactive} onClick={() => clickHeaven(i)} />
            {[0, 1, 2, 3].map((k) => {
              const on = k < count
              const cy = on ? 122 + k * 28 : 166 + k * 28
              return <Bead key={k} cx={cx} cy={cy} on={on} interactive={interactive} onClick={() => clickEarth(i, k)} />
            })}
          </g>
        )
      })}
      <rect x="10" y={BEAM_Y - 4} width={width - 20} height="10" fill="#4e3115" />
      {[3, 6].filter((x) => x < n).map((x) => {
        // dots mark every 3 rods from the right (unit rod marker)
        return null
      })}
      <circle cx={10 + ROD_W * (n - 1) + ROD_W / 2} cy={BEAM_Y + 1} r="3.5" fill="#ffd54a" />
      {showDigits && digits.map((d, i) => (
        <text key={i} x={10 + ROD_W * i + ROD_W / 2} y={H + 22} textAnchor="middle" fontSize="22" fontWeight="700" fill="#222">{d}</text>
      ))}
      {labels && digits.map((_, i) => {
        const place = n - 1 - i
        const short = ['1', '10', '100', '1K', '10K', '100K', '1M'][place]
        return (
          <text key={i} x={10 + ROD_W * i + ROD_W / 2} y={H + (showDigits ? 44 : 22)} textAnchor="middle" fontSize="15" fill="#555">{short}</text>
        )
      })}
    </svg>
  )
}

function Bead({ cx, cy, on, heaven, interactive, onClick }) {
  const fill = heaven ? (on ? '#d62839' : '#e8737f') : on ? '#1d6fa5' : '#7fb3d5'
  return (
    <g
      onClick={interactive ? onClick : undefined}
      style={{ cursor: interactive ? 'pointer' : 'default', transition: 'transform .15s' }}
      className="bead"
    >
      <ellipse cx={cx} cy={cy} rx="26" ry="13" fill={fill} stroke="#222" strokeWidth="2" />
      <ellipse cx={cx - 7} cy={cy - 4} rx="9" ry="3.5" fill="#fff" opacity="0.35" />
      {interactive && <rect x={cx - 30} y={cy - 16} width="60" height="32" fill="transparent" />}
    </g>
  )
}

export { PLACE_NAMES }
