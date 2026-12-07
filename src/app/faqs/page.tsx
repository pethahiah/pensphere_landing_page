import FAQ from "@/Landing/Components/Personal/FAQ";
import { faqPlainText, faqs } from "@/data/faqs";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ que, ans }) => ({
    "@type": "Question",
    name: que,
    acceptedAnswer: { "@type": "Answer", text: faqPlainText(ans) },
  })),
};

export default function FAQs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <FAQ standalone />
    </>
  );
}
