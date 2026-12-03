import { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Calculator } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

type PaymentRow = { month: number; interest: number; payment: number; balance: number };
const money = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const duration = (n: number) => `${Math.floor(n / 12)} yr ${n % 12} mo`;
function simulate(balance: number, rate: number, emi: number, extra = 0, lump = 0, frequency = 'everyYear') {
  const rows: PaymentRow[] = [];
  let interest = 0;
  const interval = frequency === 'everyYear' ? 12 : frequency === '2year' ? 24 : 36;
  for (let month = 1; month <= 1000 && balance > 0.000001; month++) {
    const charge = balance * rate / 1200;
    const due = balance + charge;
    const special = frequency === 'once' ? month === 1 : month % interval === 0;
    const payment = Math.min(due, emi + extra + (special ? lump : 0));
    balance = Math.max(0, due - payment);
    interest += charge;
    rows.push({ month, interest: charge, payment, balance });
    if (!Number.isFinite(balance)) break;
  }
  return { rows, interest, months: rows.length, paid: balance <= 0.000001 };
}
type Result = { principal: number; original: ReturnType<typeof simulate>; optimized: ReturnType<typeof simulate> };
const fieldClass = 'w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500';
export default function DebtPayoffCalculator() {
  const [values, setValues] = useState({ balance: '', rate: '', emi: '', extra: '', lump: '' });
  const [frequency, setFrequency] = useState('everyYear');
  const lastCalculation = useRef('');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const fields = [
    { key: 'balance', label: 'Outstanding Principal (₹)', placeholder: 'e.g. 10,00,000' },
    { key: 'rate', label: 'Interest Rate (% p.a.)', placeholder: 'e.g. 10' },
    { key: 'emi', label: 'Monthly EMI (₹)', placeholder: 'e.g. 25,000' },
    { key: 'extra', label: 'Additional Monthly Payment (₹)', placeholder: 'Optional' },
    { key: 'lump', label: 'Lump Sum Payment (₹)', placeholder: 'Optional' },
  ] as const;
  function calculate() {
    const { balance, rate, emi, extra, lump } = values;
    const [b, r, e, x, l] = [balance, rate, emi, extra, lump].map(Number);
    setResult(null); setError('');
    if (!balance || !rate || !emi || ![b,r,e,x,l].every(Number.isFinite) || b <= 0 || r < 0 || r > 100 || e <= 0 || x < 0 || l < 0) {
      setError('Enter a positive outstanding balance and EMI, a valid annual interest rate (0–100%), and non-negative extra payments.'); return;
    }
    const original = simulate(b,r,e);
    const optimized = simulate(b,r,e,x,l,frequency);
    setResult({ principal: b, original, optimized });
    if (!original.paid || !optimized.paid) {
      setError('One or both plans do not repay the loan within 1,000 months. Increase your payment. Savings cannot be compared unless both plans repay the loan.');
      return;
    }
    const calculation = JSON.stringify([b, r, e, x, l, l ? frequency : null]);
    if (calculation !== lastCalculation.current) {
      lastCalculation.current = calculation;
      trackEvent('debt_payoff_calculation', { calculator: 'debt_payoff' });
    }
  }
  const comparable = result && result.original.paid && result.optimized.paid;
  return (
    <div className="bg-white lg:bg-gray-50 min-h-screen py-8 md:py-12">
      <Helmet><title>Debt Payoff Calculator | Loan Prepayment Calculator | CreditMax</title><meta name="description" content="Estimate interest savings and reduced loan tenure with additional monthly payments and lump sum prepayments using CreditMax's debt payoff calculator."/><link rel="canonical" href="https://creditmax.in/debt-payoff"/></Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-10">
          <div className="bg-indigo-100 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4"><Calculator className="h-7 w-7 md:h-8 md:w-8 text-indigo-600"/></div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Debt Payoff Calculator</h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">Compare loan repayments and estimate how much interest you could save.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
          <form onSubmit={e => { e.preventDefault(); calculate(); }} className="lg:col-span-2 min-w-0 bg-white rounded-xl border border-gray-200 lg:shadow p-4 md:p-8 space-y-5">
            <div className="flex justify-between items-center gap-3"><h2 className="text-xl font-bold text-gray-900">Loan Details</h2><button type="button" className="text-indigo-700 font-medium px-2 py-2" onClick={() => {setValues({balance:'',rate:'',emi:'',extra:'',lump:''});setFrequency('everyYear');setResult(null);setError('');setShowSchedule(false);}}>Reset</button></div>
            {fields.map(f => <div key={f.key}>
              <label htmlFor={f.key} className="block text-sm font-medium text-gray-700 mb-2">{f.label}</label>
              <input id={f.key} type="text" inputMode={f.key === 'rate' ? 'decimal' : 'numeric'} className={fieldClass} placeholder={f.placeholder} value={f.key === 'rate' ? values[f.key] : values[f.key] === '' ? '' : Number(values[f.key]).toLocaleString('en-IN')} onChange={e => {const raw=e.target.value.replace(/,/g,'');if ((f.key === 'rate' ? /^\d{0,3}(\.\d{0,4})?$/ : /^\d{0,12}$/).test(raw)){setValues(v=>({...v,[f.key]:raw}));setResult(null);setError('');}}}/>
            </div>)}
            <div><label htmlFor="frequency" className="block text-sm font-medium text-gray-700 mb-2">Lump Sum Frequency</label><select id="frequency" className={fieldClass} value={frequency} onChange={e=>{setFrequency(e.target.value);setResult(null);setError('');}}><option value="once">Only once (end of month 1)</option><option value="everyYear">Every year (month 12, 24...)</option><option value="2year">Every 2 years</option><option value="3year">Every 3 years</option></select></div>
            <button type="submit" className="w-full bg-indigo-700 text-white py-3 rounded-lg text-base font-semibold hover:bg-indigo-800">Calculate Savings</button>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          </form>
          <div className="min-w-0 space-y-4">
            <div aria-live="polite" className="bg-white rounded-xl border border-gray-200 p-5 text-center"><h2 className="text-lg font-semibold text-green-700 mb-2">Estimated Interest Savings</h2><div className="text-3xl font-bold text-gray-900 break-words">{comparable ? money(result.original.interest-result.optimized.interest) : '—'}</div><p className="text-sm text-gray-600 mt-2">{comparable ? `${result.original.months-result.optimized.months} months saved` : 'Enter your loan details to compare plans.'}</p></div>
            <div className="bg-white rounded-xl border border-gray-200 p-5"><h3 className="text-lg font-semibold text-gray-900 mb-4">Result Summary</h3>{(['original','optimized'] as const).map(key=><div key={key} className="border-t border-gray-100 py-4 space-y-2 text-sm"><h4 className={key==='original'?'font-semibold text-indigo-700':'font-semibold text-green-700'}>{key==='original'?'Original Plan':'Optimised Plan'}</h4>{[['Principal',result?money(result.principal):'—'],['Interest',result?.[key].paid?money(result[key].interest):'—'],['Remaining tenure',result?.[key].paid?duration(result[key].months):'—']].map(([label,value])=><div key={label} className="flex justify-between gap-3"><span className="text-gray-600">{label}</span><span className="font-medium text-right break-words">{value}</span></div>)}</div>)}</div>
            <p className="text-sm leading-relaxed text-gray-600 bg-indigo-50 rounded-lg p-4">Indicative calculation assuming a constant interest rate, monthly reducing balance and payments at month-end. Prepayment charges and lender restrictions are excluded. Check your lender's terms.</p>
          </div>
        </div>
        {result && result.optimized.paid && <section className="mt-6 md:mt-10 border border-gray-200 rounded-xl bg-white p-4 md:p-6"><button type="button" aria-expanded={showSchedule} onClick={()=>setShowSchedule(v=>!v)} className="w-full text-left font-bold text-gray-900 flex justify-between gap-2"><span>Optimised Monthly Repayment Schedule</span><span className="text-indigo-700">{showSchedule?'Hide':'Show'}</span></button>{showSchedule && <div role="region" aria-label="Optimised monthly repayment schedule" tabIndex={0} className="mt-4 overflow-auto max-h-96"><table className="min-w-[480px] w-full text-sm text-right"><thead className="sticky top-0 bg-gray-100"><tr>{['Month','Payment','Interest','Closing Balance'].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{result.optimized.rows.map(row=><tr key={row.month} className="border-t"><td className="p-3">{row.month}</td><td className="p-3">{money(row.payment)}</td><td className="p-3">{money(row.interest)}</td><td className="p-3">{money(row.balance)}</td></tr>)}</tbody></table></div>}</section>}
      </div>
    </div>
  );
}
