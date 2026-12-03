import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { trackEvent } from '../lib/analytics';
import { useEmiTracking } from '../lib/useEmiTracking';
import { monthlyPayment } from '../lib/loanMath';

// For UI display
const formatCurrency = (amount: number) =>
  Number.isFinite(amount) && amount !== 0
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(amount)
    : '-';

// For PDF export: use Rs. instead of ₹
const formatCurrencyPDF = (amount: number) =>
  Number.isFinite(amount) && amount !== 0
    ? 'Rs. ' + amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })
    : '-';

const numberToWords = (num: string) => {
  if (!num || isNaN(Number(num))) return '';
  const n = Number(num);
  if (n === 0) return 'zero';
  if (n < 1000) return `${n}`;
  if (n < 100000)
    return `${Math.floor(n / 1000)} thousand${n % 1000 !== 0 ? ' ' + (n % 1000) : ''}`;
  if (n < 10000000)
    return `${Math.floor(n / 100000)} lakh${n % 100000 !== 0 ? ' ' + (n % 100000) : ''}`;
  return `${Math.floor(n / 10000000)} crore${n % 10000000 !== 0 ? ' ' + (n % 10000000) : ''}`;
};

function calculateNumbers(principal: string, rate: string, tenure: string, processingFeePercent: string) {
  const valid = Number.isFinite(Number(principal)) && Number(principal) > 0 && Number(rate) >= 1 && Number(rate) <= 25 && Number(tenure) >= 1 && Number(tenure) <= 30 && Number.isInteger(Number(tenure) * 12) && Number(processingFeePercent) >= 0 && Number(processingFeePercent) <= 5;
  if (!valid) {
    return {
      emi: 0,
      totalAmount: 0,
      totalInterest: 0,
      processingFee: 0,
      gstOnFee: 0,
    };
  }
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(tenure);
  const f = Number(processingFeePercent) || 0;

  const n = t * 12;
  const emi = monthlyPayment(p, r, n);

  const totalAmount = emi * n;
  const totalInterest = totalAmount - p;
  const processingFee = (p * f) / 100;
  const gstOnFee = processingFee * 0.18;

  return {
    emi,
    totalAmount: totalAmount + processingFee + gstOnFee,
    totalInterest,
    processingFee,
    gstOnFee,
  };
}

const getAmortizationSchedule = (principal: string, rate: string, tenure: string, emi: number) => {
  if (
    !principal ||
    !rate ||
    !tenure ||
    !emi ||
    Number(principal) === 0 ||
    Number(rate) === 0 ||
    Number(tenure) === 0
  )
    return [];
  let balance = Number(principal);
  const monthlyRate = Number(rate) / 100 / 12;
  const months = Number(tenure) * 12;
  const schedule = [];
  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    const principalComp = i === months ? balance : Math.min(balance, emi - interest);
    schedule.push({
      month: i,
      principalPaid: principalComp,
      interestPaid: interest,
      closingBalance: Math.max(0, balance - principalComp),
    });
    balance -= principalComp;
    if (balance <= 0) break;
  }
  return schedule;
};

const exportPDF = async ({
  principal,
  rate,
  tenure,
  processingFeePercent,
  emi,
  totalInterest,
  processingFee,
  gstOnFee,
  totalAmount,
  schedule,
}: ReturnType<typeof calculateNumbers> & {
  principal: string;
  rate: string;
  tenure: string;
  processingFeePercent: string;
  schedule: ReturnType<typeof getAmortizationSchedule>;
}) => {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  let y = 15;

  doc.setFontSize(18);
  doc.text('Loan EMI & Amortization Schedule', 15, y);
  y += 12;

  doc.setFontSize(12);
  doc.text(`Loan Amount: ${formatCurrencyPDF(Number(principal)) || '-'}`, 15, y);
  doc.text(`Interest Rate: ${rate} %`, 110, y);
  y += 9;
  doc.text(`Tenure: ${tenure} years`, 15, y);
  doc.text(`Processing Fee: ${processingFeePercent || 0} %`, 110, y);
  y += 14;

  doc.setFontSize(14);
  doc.text('Summary', 15, y);
  y += 9;

  doc.setFontSize(12);
  doc.text(`Monthly EMI: ${formatCurrencyPDF(emi)}`, 15, y);
  y += 7;
  doc.text(`Total Interest: ${formatCurrencyPDF(totalInterest)}`, 15, y);
  y += 7;
  doc.text(`Processing Fee: ${formatCurrencyPDF(processingFee)}`, 15, y);
  y += 7;
  doc.text(`GST on Fee: ${formatCurrencyPDF(gstOnFee)}`, 15, y);
  y += 7;
  doc.text(`Total Cost: ${formatCurrencyPDF(totalAmount)}`, 15, y);
  y += 14;

  doc.setFontSize(14);
  doc.text('Amortization Schedule', 15, y);
  y += 9;

  doc.setFontSize(11);
  doc.text('Month', 15, y);
  doc.text('Principal', 40, y);
  doc.text('Interest', 75, y);
  doc.text('Balance', 110, y);
  y += 7;

  schedule.forEach((row) => {
    if (y > 280) {
      doc.addPage();
      y = 15;
    }
    doc.text(`${row.month}`, 15, y);
    doc.text(formatCurrencyPDF(row.principalPaid), 40, y);
    doc.text(formatCurrencyPDF(row.interestPaid), 75, y);
    doc.text(row.closingBalance === 0 ? 'Rs. 0' : formatCurrencyPDF(row.closingBalance), 110, y);
    y += 7;
  });

  const fileName = 'EMI-Amortization-Summary.pdf';
  await doc.save(fileName, { returnPromise: true });
  trackEvent('pdf_download', { calculator: 'emi', file_name: fileName });
};

const EMICalculator = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [processingFeePercent, setProcessingFeePercent] = useState('');
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState(false);
  const result = calculateNumbers(principal, rate, tenure, processingFeePercent);
  const { emi, totalAmount, totalInterest, processingFee, gstOnFee } = result;
  const schedule = getAmortizationSchedule(principal, rate, tenure, emi);

  useEmiTracking('standalone', [principal, rate, tenure, processingFeePercent], emi > 0);

  const handleExport = async () => {
    setExporting(true);
    setExportError(false);
    try {
      await exportPDF({ principal, rate, tenure, processingFeePercent, ...result, schedule });
    } catch {
      setExportError(true);
    } finally {
      setExporting(false);
    }
  };

  const handleReset = () => {
    setPrincipal('');
    setRate('');
    setTenure('');
    setProcessingFeePercent('');
  };

  const loanBreakdown = [
    { label: 'Principal Amount', value: Number(principal) || 0, color: 'bg-blue-600' },
    { label: 'Total Interest', value: totalInterest || 0, color: 'bg-red-600' },
    { label: 'Processing Fee', value: processingFee || 0, color: 'bg-green-600' },
    { label: 'GST on Fee', value: gstOnFee || 0, color: 'bg-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <Helmet>
        <title>Loan EMI Calculator | CreditMax</title>
        <meta name="description" content="Calculate monthly loan EMI, total interest, processing fees and GST. Compare repayments and export an amortization schedule with CreditMax." />
        <link rel="canonical" href="https://creditmax.in/emi-calculator" />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-12">
          <div className="bg-blue-100 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-6">
            <Calculator className="h-7 w-7 md:h-10 md:w-10 text-blue-600" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4">EMI Calculator</h1>
          <p className="text-base md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Calculate your loan EMI and plan your finances better
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-10">
          <div className="lg:col-span-2 min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
              <div className="flex flex-wrap gap-2 justify-between items-center mb-5 md:mb-8">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900">Loan Details</h2>
                <button
                  onClick={handleReset}
                  className="text-sm md:text-lg text-blue-600 hover:underline font-medium py-2"
                  type="button"
                >
                  Reset
                </button>
              </div>
              <div className="space-y-6 md:space-y-10">
                <div>
                  <label className="block text-base md:text-lg font-medium text-gray-700 mb-2">
                    Loan Amount
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Loan amount in rupees"
                    value={principal ? Number(principal).toLocaleString('en-IN', { maximumFractionDigits: 0 }) : ''}
                    placeholder="Enter loan amount"
                    onChange={(e) => setPrincipal(e.target.value.replace(/[^0-9]/g, '').replace(/^0+/, '').slice(0, 12))}
                    className="w-full min-w-0 px-3 py-3 md:px-5 md:py-4 text-base md:text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Loan amount slider"
                    min="100000"
                    max="10000000"
                    step="10000"
                    value={principal || 100000}
                    onChange={(e) => setPrincipal(e.target.value)}
                    className="w-full h-8 mt-2 accent-blue-600"
                  />
                  {principal && (
                    <div className="text-sm text-gray-500 mt-1">{numberToWords(principal)}</div>
                  )}
                </div>
                <div>
                  <label className="block text-base md:text-lg font-medium text-gray-700 mb-2">
                    Interest Rate (% p.a.)
                  </label>
                  <input
                    type="number"
                    aria-label="Annual interest rate in percent"
                    value={rate}
                    min={1}
                    max={25}
                    step={0.01}
                    placeholder="Enter interest rate"
                    onChange={(e) => setRate(e.target.value.replace(/^0+/, ''))}
                    className="w-full min-w-0 px-3 py-3 md:px-5 md:py-4 text-base md:text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Annual interest rate slider"
                    min="1"
                    max="25"
                    step="0.01"
                    value={rate || 10}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full h-8 mt-2 accent-blue-600"
                  />
                  {rate && (
                    <div className="text-sm text-gray-500 mt-1">{numberToWords(rate)} percent</div>
                  )}
                </div>
                <div>
                  <label className="block text-base md:text-lg font-medium text-gray-700 mb-2">
                    Loan Tenure (Years)
                  </label>
                  <input
                    type="number"
                    aria-label="Loan tenure in years"
                    value={tenure}
                    min={1}
                    max={30}
                    placeholder="Enter tenure in years"
                    onChange={(e) => setTenure(e.target.value.replace(/^0+/, ''))}
                    className="w-full min-w-0 px-3 py-3 md:px-5 md:py-4 text-base md:text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Loan tenure slider"
                    min="1"
                    max="30"
                    step="1"
                    value={tenure || 5}
                    onChange={(e) => setTenure(e.target.value)}
                    className="w-full h-8 mt-2 accent-blue-600"
                  />
                  {tenure && (
                    <div className="text-sm text-gray-500 mt-1">
                      {numberToWords(tenure)} {tenure === '1' ? 'year' : 'years'}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-base md:text-lg font-medium text-gray-700 mb-2">
                    Processing Fee (% of Principal)
                  </label>
                  <input
                    type="number"
                    aria-label="Processing fee in percent"
                    value={processingFeePercent}
                    min={0}
                    max={5}
                    step={0.01}
                    placeholder="Enter processing fee"
                    onChange={(e) => setProcessingFeePercent(e.target.value.replace(/^0+/, ''))}
                    className="w-full min-w-0 px-3 py-3 md:px-5 md:py-4 text-base md:text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <input
                    type="range"
                    aria-label="Processing fee slider"
                    min="0"
                    max="5"
                    step="0.01"
                    value={processingFeePercent || 0}
                    onChange={(e) => setProcessingFeePercent(e.target.value)}
                    className="w-full h-8 mt-2 accent-blue-600"
                  />
                  {processingFeePercent && (
                    <div className="text-sm text-gray-500 mt-1">
                      {numberToWords(processingFeePercent)} percent
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 md:space-y-8 min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-5">Monthly EMI</h2>
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-3 break-words">
                {emi ? formatCurrency(emi) : '-'}
              </div>
              <p className="text-base md:text-lg text-gray-600">Your monthly installment</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-5">Loan Summary</h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-lg">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">Principal Amount</span>
                  <span className="font-semibold text-right break-all">{formatCurrency(Number(principal))}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">Total Interest</span>
                  <span className="font-semibold text-right break-all">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">Processing Fee</span>
                  <span className="font-semibold text-right break-all">{formatCurrency(processingFee)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">GST on Fee</span>
                  <span className="font-semibold text-right break-all">{formatCurrency(gstOnFee)}</span>
                </div>
                <div className="flex justify-between gap-3 border-t pt-4 text-base md:text-xl font-semibold">
                  <span>Total Amount</span>
                  <span>{formatCurrency(totalAmount)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleExport}
                disabled={exporting || !schedule.length}
                className="mt-5 md:mt-8 w-full py-3 rounded-lg bg-blue-600 text-white text-base md:text-lg font-semibold enabled:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {exporting ? 'Preparing PDF…' : 'Export PDF Summary'}
              </button>
              {exportError && <p role="alert" className="mt-2 text-sm text-red-700">PDF export failed. Please try again.</p>}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-5">Loan Breakdown</h2>
              <div className="space-y-4 md:space-y-5 text-sm md:text-lg">
                {loanBreakdown.map(
                  (item, index) =>
                    totalAmount > 0 && (
                      <div key={index}>
                        <div className="flex justify-between gap-3 mb-1">
                          <span className="text-gray-600">{item.label}</span>
                          <span className="font-medium">{formatCurrency(item.value)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`${item.color} h-3 rounded-full`}
                            style={{
                              width: `${(item.value / totalAmount) * 100}%`,
                              minWidth: item.value > 0 ? '2%' : '0',
                            }}
                          />
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 md:p-6 border border-blue-200 text-sm md:text-lg">
              <div className="flex items-start space-x-3">
                <Info className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="font-semibold text-blue-900 mb-2 text-lg md:text-xl">Important Note</h2>
                  <p className="text-blue-800">
                    This is an indicative calculation. Actual EMI may vary based on the bank's
                    terms and conditions, processing fees, and other charges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 md:mt-16 bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
          <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-6">Loan Amortization Schedule</h2>
          {schedule && schedule.length > 0 ? (
            <div role="region" aria-label="Loan amortization schedule" tabIndex={0} className="overflow-auto max-w-full max-h-[28rem] border rounded-lg text-sm md:text-lg">
              <table className="min-w-[540px] w-full whitespace-nowrap">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-3 md:px-4 py-3 border-b border-gray-300 text-left">Month</th>
                    <th className="px-3 md:px-4 py-3 border-b border-gray-300 text-left">Principal Paid</th>
                    <th className="px-3 md:px-4 py-3 border-b border-gray-300 text-left">Interest Paid</th>
                    <th className="px-3 md:px-4 py-3 border-b border-gray-300 text-left">Closing Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-3 md:px-4 py-2">{row.month}</td>
                      <td className="px-3 md:px-4 py-2">{formatCurrency(row.principalPaid)}</td>
                      <td className="px-3 md:px-4 py-2">{formatCurrency(row.interestPaid)}</td>
                      <td className="px-3 md:px-4 py-2">{row.closingBalance === 0 ? '₹0' : formatCurrency(row.closingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-gray-500 text-sm md:text-lg">
              Please fill all loan details to see amortization schedule.
            </div>
          )}
        </div>
        <div className="mt-6 md:mt-16 bg-white rounded-xl border border-gray-100 shadow-sm md:shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
          <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-3">Quick Loan Options</h2>
          <p className="text-sm text-gray-600 mb-4">Indicative rates only; actual rates depend on lender policy and eligibility.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8 text-sm md:text-lg">
            {[
              { rate: '7.5%', name: 'Home Loan' },
              { rate: '10.5%', name: 'Personal Loan' },
              { rate: '8.5%', name: 'Mortgage Loan' },
              { rate: '15%', name: 'Business Loan' },
            ].map(({ rate, name }, i) => (
              <div
                key={i}
                className="text-center p-3 md:p-6 border border-gray-200 rounded-lg"
              >
                <div className="text-2xl md:text-4xl font-bold text-blue-600 mb-2">{rate}</div>
                <div className="text-gray-700">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
