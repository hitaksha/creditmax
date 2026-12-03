export function monthlyPayment(principal: number, annualRate: number, months: number) {
  const rate = annualRate / 1200;
  return rate === 0 ? principal / months : principal * rate / -Math.expm1(-months * Math.log1p(rate));
}
