type LoanType = 'business' | 'mortgage' | 'home' | 'personal' | 'unspecified';
type Events = {
  generate_lead: { loan_type: LoanType; form_name: 'loan_enquiry' };
  whatsapp_click: { event_category: 'engagement'; event_label: 'Floating Widget' };
  phone_click: { event_category: 'engagement'; event_label: 'Header' | 'Contact'; contact_location: 'header' | 'contact' };
  email_click: Events['phone_click'];
  partner_signup: { form_name: 'partner_signup' };
  emi_calculation: { calculator: 'standalone' | 'embedded' };
  debt_payoff_calculation: { calculator: 'debt_payoff' };
  pdf_download: { calculator: 'emi'; file_name: 'EMI-Amortization-Summary.pdf' };
};

declare global {
  interface Window {
    gtag?: (command: 'event', name: keyof Events, parameters: Events[keyof Events]) => void;
  }
}

export function trackEvent<Name extends keyof Events>(name: Name, parameters: Events[Name]) {
  try {
    window.gtag?.('event', name, parameters);
  } catch {
    // Analytics is optional and must never interrupt the interaction.
  }
}

export function trackLoanEnquiry(loanType: string) {
  const knownType = loanType === 'business' || loanType === 'mortgage' || loanType === 'home' || loanType === 'personal';
  trackEvent('generate_lead', { loan_type: knownType ? loanType : 'unspecified', form_name: 'loan_enquiry' });
}

export function trackContactClick(event: 'phone_click' | 'email_click', location: 'header' | 'contact') {
  trackEvent(event, {
    event_category: 'engagement',
    event_label: location === 'header' ? 'Header' : 'Contact',
    contact_location: location,
  });
}
