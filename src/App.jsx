import { useState, useEffect } from 'react'
import Abacus, { digitsToNumber, numberToDigits } from './Abacus.jsx'
import Cheatsheets from './Cheatsheets.jsx'

const WORDS = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten-thousands', 'Hundred-thousands', 'Millions']

function Explorer() {
  const [rods, setRods] = useState(5)
  const [digits, setDigits] = useState(numberToDigits(0, 5))
  const [input, setInput] = useState('')
  const value = digitsToNumber(digits)
  const changeRods = (r) => { setRods(r); setDigits(numberToDigits(value, r)) }
  const expanded = digits
    .map((d, i) => d * 10 ** (digits.length - 1 - i))
    .filter((x) => x > 0)
    .join(' + ')
  return (
    <div className="card">
      <div className="readout">{value.toLocaleString()}</div>
      <p className="muted">{expanded || '0'}</p>
      <Abacus digits={digits} onChange={setDigits} />
      <div className="controls">
        <button onClick={() => setDigits(numberToDigits(0, rods))}>Clear</button>
        <label>Rods
          <select value={rods} onChange={(e) => changeRods(+e.target.value)}>
            {[3, 4, 5, 7, 9].map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <input
          inputMode="numeric" placeholder="Type a number" value={input}
          onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
        />
        <button onClick={() => input && setDigits(numberToDigits(+input, rods))}>Show</button>
      </div>
      <p className="muted">Tap a red bead (5) or blue bead (1) to move it to or from the beam.</p>
    </div>
  )
}

function Practice() {
  const [level, setLevel] = useState(1)
  const rods = level + 1
  const rand = (l) => Math.floor(Math.random() * (10 ** l - 1)) + 1
  const [target, setTarget] = useState(() => rand(1))
  const [mode, setMode] = useState('set') // set: show number, build it. read: show abacus, type number
  const [digits, setDigits] = useState(numberToDigits(0, 2))
  const [guess, setGuess] = useState('')
  const [msg, setMsg] = useState('')
  const [score, setScore] = useState({ ok: 0, total: 0 })

  const next = (l = level, m = mode) => {
    const t = rand(l)
    setTarget(t); setMsg(''); setGuess('')
    setDigits(m === 'set' ? numberToDigits(0, l + 1) : numberToDigits(t, l + 1))
  }
  useEffect(() => { next(level, mode) }, [level, mode]) // eslint-disable-line

  const check = () => {
    const correct = mode === 'set' ? digitsToNumber(digits) === target : Number(guess) === target
    setScore((s) => ({ ok: s.ok + (correct ? 1 : 0), total: s.total + 1 }))
    setMsg(correct ? 'Correct!' : 'Not yet. Try again or tap Next.')
    if (correct) setTimeout(() => next(), 900)
  }
  return (
    <div className="card">
      <div className="controls">
        <label>Mode
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="set">Make the number</option>
            <option value="read">Read the abacus</option>
          </select>
        </label>
        <label>Level
          <select value={level} onChange={(e) => setLevel(+e.target.value)}>
            <option value={1}>1 digit</option><option value={2}>2 digits</option><option value={3}>3 digits</option><option value={4}>4 digits</option>
          </select>
        </label>
        <span className="score">{score.ok}/{score.total}</span>
      </div>
      {mode === 'set' ? <div className="readout">Make {target}</div> : <div className="readout">What number?</div>}
      <Abacus digits={digits} onChange={mode === 'set' ? setDigits : undefined} labels showDigits={mode === 'set'} />
      <div className="controls">
        {mode === 'read' && <input inputMode="numeric" placeholder="Your answer" value={guess} onChange={(e) => setGuess(e.target.value.replace(/\D/g, ''))} />}
        <button onClick={check}>Check</button>
        <button onClick={() => next()}>Next</button>
      </div>
      <p className={'msg ' + (msg.startsWith('Correct') ? 'good' : '')}>{msg}</p>
    </div>
  )
}

export default function App() {
  const initial = location.hash.replace('#/', '') || 'abacus'
  const [tab, setTab] = useState(['abacus', 'practice', 'cheatsheets'].includes(initial) ? initial : 'abacus')
  const go = (t) => { setTab(t); location.hash = '#/' + t }
  return (
    <div className={'app tab-' + tab}>
      <header className="noprint">
        <h1>Virtual Abacus</h1>
        <nav>
          {[['abacus', 'Abacus'], ['practice', 'Practice'], ['cheatsheets', 'Cheatsheets']].map(([k, l]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => go(k)}>{l}</button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'abacus' && <Explorer />}
        {tab === 'practice' && <Practice />}
        {tab === 'cheatsheets' && <Cheatsheets />}
      </main>
    </div>
  )
}
