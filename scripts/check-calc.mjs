// Uji kalkulator: npm run check
import { evaluate, toInput, show } from '../src/lib/calc.js';
const cells = [10, 20, 30];
const T = [['2+3*4', 14], ['(2+3)*4', 20], ['2^3^2', 512], ['-2^2', -4], ['2^-1', 0.5], ['=3.000.000*9,81', 29430000], ['1.225*2', 2.45], ['1.250,5+1', 1251.5], ['10%', 0.1], ['200*15%', 30],
  ['2π', 2 * Math.PI], ['3(4+1)', 15], ['√16+1', 5], ['√(9+16)', 5], ['2×3÷4−1', 0.5], ['5²', 25], ['2x3', 6], ['6E-3*2', 0.012], ['1,2e3', 1200], ['sin(30)', 0.5], ['log(1000)', 3], ['log(8;2)', 3], ['ln(e)', 1],
  ['SUM(A1:A3)', 60], ['AVERAGE(1;2;3)', 2], ['A2/A1', 2], ['MAX(1;5;3)', 5], ['1 250+1', 1251], ['100*exp(-1)', 100 / Math.E], ['sqrt(2)^2', 2], ['1/2*4', 2], [',5+.5', 1], ['e^2', Math.E ** 2], ['2*(3+4', 14], ['cos(90)', 6.123e-17], ['100/(1+0,1)^2', 100 / 1.21], ['8^(2/3)', 4], ['PI()', Math.PI]];
const BAD = ['', '2+', '1/0', '2 3', 'SUM(1,2,3)', 'foo(1)', 'A9', '√(-1)', '2)', 'constructor(1)', 'a1:a2', 'sin', '2$3'];
const err = [];
for (const [s, w] of T) { try { const v = evaluate(s, { cells }); if (Math.abs(v - w) > 1e-9 * Math.max(1, Math.abs(w))) err.push(`${s} = ${v}, seharusnya ${w}`); } catch (e) { err.push(`${s}: ${e.message}`); } }
for (const s of BAD) { try { err.push(`"${s}" seharusnya ditolak, hasil ${evaluate(s, { cells })}`); } catch { /* benar */ } }
if (toInput(0.1 + 0.2) !== '0,3' || show(1234567.5) !== '1\u202f234\u202f567,5' || show(-1234) !== '-1\u202f234') err.push('format angka salah');
for (const v of [1234.5, 1e-9, 3e20, -0.25]) if (Math.abs(evaluate(toInput(v)) - v) > 1e-6 * Math.abs(v)) err.push(`toInput ${v} → ${toInput(v)}`);
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log(`OK: kalkulator lulus ${T.length + BAD.length} uji.`);
