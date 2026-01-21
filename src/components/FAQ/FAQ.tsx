import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Odunade Tech?",
    answer:
      "Odunade Tech is a platform designed to provide fair access to remote opportunities and digital services for individuals across Nigeria and beyond."
  },
  {
    question: "Who can apply for opportunities on the platform?",
    answer:
      "Anyone interested in remote work can apply. We support both technical and non-technical roles, including opportunities that require no prior experience."
  },
  {
    question: "Do I need prior experience or technical skills?",
    answer:
      "Not always. Some opportunities require specific skills, while others are designed for beginners with little or no prior experience."
  },
  {
    question: "Are the opportunities fully remote?",
    answer:
      "Yes. All opportunities listed on the platform are remote-first and accessible regardless of your location."
  },
  {
    question: "How do I get started?",
    answer:
      "You can get started by creating an account, exploring available opportunities, and applying to roles that match your interests."
  }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="faq">
      <div className="faq-header">
        <h2>Frequently Asked Questions</h2>
        <p>
          Answers to common questions about how the platform works and who it’s
          for.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "open" : ""}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{item.question}</span>
              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
