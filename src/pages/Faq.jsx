import { useState } from 'react'

const faqs = [
  {
    question: 'What are the differences in the services provided?',
    answer: 'Therapy & Mental Health sessions focus on your overall well-being and mental health, while Academic Counseling is geared toward guided steps and resources to help you reach academic or personal goals.'
  },
  {
    question: 'How are services provided?',
    answer: 'Sessions are available both in-person and virtually, depending on what works best for your schedule and comfort level.'
  },
  {
    question: 'What is the cancellation policy?',
    answer: 'We ask for at least 24 hours notice for cancellations. Late cancellations or missed sessions may be subject to a fee.'
  },
  {
    question: 'Are there sliding scale options?',
    answer: 'Yes — reach out through our contact form and let us know your situation. We do our best to make sessions accessible.'
  },
]

function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section id="faq">
      <div className="section-header faq-header">
        <h1>Frequently Asked Questions</h1>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div className={`faqItem ${isOpen ? 'open' : ''}`} key={i}>
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{item.question}</span>
                <span className="toggleIcon">{isOpen ? '−' : '+'}</span>
              </button>
              <div className="faq-answer-wrapper">
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Faq;
