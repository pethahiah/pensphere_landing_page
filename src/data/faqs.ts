// Shared by the homepage FAQ section and the /faqs page.
// `ans` may contain simple HTML (links); it is rendered with html-react-parser.
export type Faq = { que: string; ans: string };

export const faqs: Faq[] = [
  {
    que: "What is PenSphere?",
    ans: "PenSphere is a Pension Remittance Platform designed for Employers to efficiently remit pension payments to Pension Funds Custodians, who manage Pension Funds Administrators."
  },
  {
    que: "Who can use PenSphere?",
    ans: "All employers are required to use PenSphere to remit pension payments."
  },
  {
    que: "How do I register on PenSphere?",
    ans: "Employers can register on PenSphere by visiting <a href='/#hero' className='text-teal-600 underline'> www.pensphere.ng </a>, clicking on Get Started, and following the registration process, which includes providing company information and uploading required documents."
  },
  {
    que: "How do I remit pension payments through PenSphere?",
    ans: "Employers can remit pension payments by logging into their PenSphere account, selecting the payment option, and uploading the required payment files. "
  },
  {
    que: "How long does it take for Pension Schedules to be processed?",
    ans: "Submitted Pension schedules are typically verified and processed within 30 minutes."
  },
  {
    que: "How secure is PenSphere?",
    ans: "PenSphere employs robust security measures including encryption and secure servers, to protect employer and employee data."
  },
];

// Plain-text answer for structured data (drops HTML tags, collapses spaces).
export const faqPlainText = (ans: string) => ans.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
