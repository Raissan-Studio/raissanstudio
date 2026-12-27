"use client";

import { useState } from "react";
import { faqItems } from "@/content/faq";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section light" aria-labelledby="faq-title">
      <div className="site-container layout-grid">
        <div className="faq-wrap">
          <h2 id="faq-title" className="type-h2 section-title">
            Sebelum ngobrol, mungkin kamu mau tanya ini.
          </h2>
          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <h3 className="faq-heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="faq-q-text">{item.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        <span className="faq-icon-h" />
                        <span className="faq-icon-v" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-answer"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
