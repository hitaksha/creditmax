import React, { useId, useState } from 'react';
import { monthlyPayment } from '../lib/loanMath';
import { useEmiTracking } from '../lib/useEmiTracking';

interface EMICalculatorProps {
  defaultPrincipal?: number;
  defaultRate?: number;
  defaultTenure?: number;
  primaryColor?: string;
  accentColor?: string;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({
  defaultPrincipal = 500000,
  defaultRate = 10,
  defaultTenure = 5,
  primaryColor = 'blue'
}) => {
  const [principal, setPrincipal] = useState<number>(defaultPrincipal);
  const [rate, setRate] = useState<number>(defaultRate);
  const [tenure, setTenure] = useState<number>(defaultTenure);
  const id = useId();
  const [edited, setEdited] = useState(false);
  const valid = principal > 0 && rate >= 0 && tenure > 0
    && [principal, rate, tenure].every(Number.isFinite);
  const monthly = valid ? monthlyPayment(principal, rate, tenure * 12) : 0;
  const emi = Number.isFinite(monthly) ? monthly : 0;
  const totalAmount = emi * tenure * 12;
  const totalInterest = rate === 0 ? 0 : Math.max(0, totalAmount - principal);

  useEmiTracking('embedded', [principal, rate, tenure], emi > 0, edited);

  const formatCurrency = (amount: number) => {
    if (!emi || !Number.isFinite(amount)) return "—";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Define color classes based on the primary color
  const getColorClasses = () => {
    switch (primaryColor) {
      case 'blue':
        return {
          focus: 'focus:ring-blue-500',
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-600'
        };
      case 'green':
        return {
          focus: 'focus:ring-green-500',
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-600'
        };
      case 'purple':
        return {
          focus: 'focus:ring-purple-500',
          bg: 'bg-purple-50',
          border: 'border-purple-200',
          text: 'text-purple-600'
        };
      case 'orange':
        return {
          focus: 'focus:ring-orange-500',
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          text: 'text-orange-600'
        };
      default:
        return {
          focus: 'focus:ring-blue-500',
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-600'
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={`${id}-principal`} className="block text-sm font-medium text-gray-700 mb-2">
          Loan Amount (₹)
        </label>
        <input
          type="number"
          id={`${id}-principal`}
          min={1}
          value={Number.isNaN(principal) ? '' : principal}
          onChange={e => {
            setPrincipal(e.target.valueAsNumber);
            setEdited(true);
          }}
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg ${colors.focus} focus:border-transparent text-gray-900`}
          placeholder="Enter loan amount"
        />
      </div>

      <div>
        <label htmlFor={`${id}-rate`} className="block text-sm font-medium text-gray-700 mb-2">
          Interest Rate (% per annum)
        </label>
        <input
          type="number"
          id={`${id}-rate`}
          min={0}
          value={Number.isNaN(rate) ? '' : rate}
          onChange={e => {
            setRate(e.target.valueAsNumber);
            setEdited(true);
          }}
          step="0.1"
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg ${colors.focus} focus:border-transparent text-gray-900`}
          placeholder="Enter interest rate"
        />
      </div>

      <div>
        <label htmlFor={`${id}-tenure`} className="block text-sm font-medium text-gray-700 mb-2">
          Loan Tenure (Years)
        </label>
        <input
          type="number"
          id={`${id}-tenure`}
          min={0}
          value={Number.isNaN(tenure) ? '' : tenure}
          onChange={e => {
            setTenure(e.target.valueAsNumber);
            setEdited(true);
          }}
          className={`w-full px-4 py-3 border border-gray-300 rounded-lg ${colors.focus} focus:border-transparent text-gray-900`}
          placeholder="Enter loan tenure"
        />
      </div>

      <div className={`${colors.bg} rounded-lg p-4 ${colors.border}`}>
        <h3 className="font-semibold text-gray-900 mb-3">EMI Calculation</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Monthly EMI:</span>
            <span className="font-bold text-gray-900">{formatCurrency(emi)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Interest:</span>
            <span className="font-semibold text-gray-900">{formatCurrency(totalInterest)}</span>
          </div>
          <div className="flex justify-between border-t pt-2">
            <span className="text-gray-900 font-medium">Total Amount:</span>
            <span className="font-bold text-lg text-gray-900">{formatCurrency(totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;