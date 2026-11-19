import Abacus, { numberToDigits } from './Abacus.jsx'

const Sheet = ({ title, sub, children }) => (
  <section className="sheet">
    <h2>{title}</h2>
    {sub && <p className="sub">{sub}</p>}
    {children}
    <footer>Virtual Abacus cheatsheet</footer>
  </section>
)

export default function Cheatsheets() {
  return (
    <div className="sheets">
      <div className="noprint printbar">
        <button onClick={() => window.print()}>Print / Save as PDF</button>
        <a href="./abacus-cheatsheets.pdf" download> Download PDF</a><span> &nbsp; Four A4 pages. In the print dialog, turn on background graphics.</span>
      </div>

      <Sheet title="How to Read the Abacus" sub="Soroban: 1 heaven bead and 4 earth beads on every rod.">
        <div className="two">
          <div>
            <Abacus digits={[3, 0, 7, 5]} labels showDigits />
            <p className="cap">Example: this abacus shows <b>3,075</b></p>
          </div>
          <ol className="steps">
            <li><b>Beam</b>: the bar across the middle. Only beads touching the beam count.</li>
            <li><b>Heaven bead</b> (top, red): worth <b>5</b>. Pushed down to the beam = counts.</li>
            <li><b>Earth beads</b> (bottom, blue): worth <b>1</b> each. Pushed up to the beam = counts.</li>
            <li>Each rod is one <b>place value</b>. Far right = ones, then tens, hundreds, thousands.</li>
            <li>For each rod: add the heaven (5 or 0) and the earth beads touching the beam. That is one digit.</li>
            <li>Read the rods left to right. An empty rod is <b>0</b>.</li>
            <li>The yellow dot marks the ones rod.</li>
          </ol>
        </div>
        <h3>Read a rod</h3>
        <table className="rule">
          <tbody>
            <tr><td>Heaven bead</td><td>5 or 0</td></tr>
            <tr><td>+ Earth beads touching the beam</td><td>0 to 4</td></tr>
            <tr><td>= Digit on that rod</td><td>0 to 9</td></tr>
          </tbody>
        </table>
        <h3>Try it: what number is this?</h3>
        <div className="row">
          {[2048, 9506, 7391].map((n) => (
            <div key={n}><Abacus digits={numberToDigits(n, 4)} compact labels={false} showDigits={false} /><p className="cap">Answer: ______</p></div>
          ))}
        </div>
        <p className="sub">Answers: 2,048 &nbsp; 9,506 &nbsp; 7,391</p>
      </Sheet>

      <Sheet title="Digits 0 to 9 on One Rod" sub="Learn each digit as a picture.">
        <div className="grid5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <div key={d} className="cell">
              <Abacus digits={[d]} compact labels={false} showDigits />
              <p className="cap">{d >= 5 ? `5 + ${d - 5}` : d === 0 ? 'nothing' : `${d} earth`}</p>
            </div>
          ))}
        </div>
        <table className="rule">
          <tbody>
            <tr><td>0 to 4</td><td>Only earth beads. Heaven bead stays up.</td></tr>
            <tr><td>5</td><td>Only the heaven bead down.</td></tr>
            <tr><td>6 to 9</td><td>Heaven bead down, plus 1 to 4 earth beads.</td></tr>
          </tbody>
        </table>
      </Sheet>

      <Sheet title="Place Value" sub="Same beads, bigger number: move the rod to the left.">
        <table className="rule wide">
          <thead><tr><th>Rod</th><th>Name</th><th>One earth bead is</th><th>Heaven bead is</th></tr></thead>
          <tbody>
            {[['1st (right)', 'Ones', 1, 5], ['2nd', 'Tens', 10, 50], ['3rd', 'Hundreds', 100, 500], ['4th', 'Thousands', '1,000', '5,000']].map((r) => (
              <tr key={r[1]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
        <h3>Examples</h3>
        <div className="row">
          {[36, 407, 1250, 8999].map((n) => (
            <div key={n}>
              <Abacus digits={numberToDigits(n, String(n).length)} compact labels showDigits />
              <p className="cap"><b>{n.toLocaleString()}</b></p>
            </div>
          ))}
        </div>
        <h3>Expanded form</h3>
        <p className="big">3,075 = 3000 + 0 + 70 + 5</p>
      </Sheet>

      <Sheet title="Adding and Subtracting" sub="When a rod has no room, use a friend.">
        <div className="two">
          <div>
            <h3>Friends of 5</h3>
            <p className="small">Pairs that make 5. Use when you cannot add earth beads.</p>
            <table className="rule"><tbody>
              {[[1, 4], [2, 3], [3, 2], [4, 1]].map(([a, b]) => (
                <tr key={a}><td>+{a}</td><td>= +5 −{b}</td></tr>
              ))}
            </tbody></table>
          </div>
          <div>
            <h3>Friends of 10</h3>
            <p className="small">Pairs that make 10. Use when the rod is full: carry 1 to the next rod.</p>
            <table className="rule"><tbody>
              {[[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [6, 4], [7, 3], [8, 2], [9, 1]].map(([a, b]) => (
                <tr key={a}><td>+{a}</td><td>= +10 −{b}</td></tr>
              ))}
            </tbody></table>
          </div>
        </div>
        <h3>Steps</h3>
        <ol className="steps">
          <li>Clear the abacus. Set the first number.</li>
          <li>Add or subtract one rod at a time, <b>left to right</b>.</li>
          <li>If the rod cannot take it, use a friend of 5 or 10.</li>
          <li>Read the answer from the beads touching the beam.</li>
        </ol>
        <p className="small">Example 7 + 6: ones rod shows 7. +6 = +10 −4, so add 1 to the tens rod and take 4 off the ones rod. Answer 13.</p>
      </Sheet>
    </div>
  )
}
