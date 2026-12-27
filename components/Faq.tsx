import { faqItems } from "@/content/faq";

export default function Faq() {
  return (
    <section className="section light" aria-labelledby="faq-title">
      <div className="site-container layout-grid">
        <div className="faq-wrap">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="type-h2 section-title">
            Pertanyaan yang sering muncul.
          </h2>
          <div className="faq-list">
            {faqItems.map((item) => (
              <details key={item.question} className="faq-item">
                <summary className="faq-question">
                  <span className="type-h3">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
