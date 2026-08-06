import { useState } from 'react'

function ContactUs() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    contactMethod: 'email',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire this up to your form backend / email service
    console.log('Contact form submitted:', form)
    setSubmitted(true)
  }

  return (
    <section id="contact-us">
      <div className="contact-inner">
        <div className="contact-form-block">
          <h1>Take the first step.</h1>

          {submitted ? (
            <p className="contact-success">Thanks for reaching out — we'll be in touch soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={form.name} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label>Preferred method of contact:</label>
                <div className="radio-group">
                  {['email', 'phone', 'text'].map((method) => (
                    <label className="radio-option" key={method}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={form.contactMethod === method}
                        onChange={handleChange}
                      />
                      <span className="radio-custom"></span>
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="service">Which service are you seeking?</label>
                <select id="service" name="service" value={form.service} onChange={handleChange}>
                  <option value="" disabled>Select a focus area</option>
                  <option value="therapy">Therapy & Mental Health</option>
                  <option value="academic">Academic Counseling</option>
                  <option value="other">Not sure yet</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">How can we support you? (Optional)</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                <button type="submit" className="round-button">Send</button>
              </div>
              
              <p className="form-disclaimer">
                We'll respond within 3–5 business days,<br />
                and we look forward to speaking with you!
              </p>
            </form>
          )}
        </div>

        <div className="contact-img-block">
          <div id="contact-squiggle">
            <img src="/images/contact-us-squiggle.svg" />
          </div>
          <img className="contact-img" src="/images/contact-us.jpg" />
        </div>
      </div>
    </section>
  )
}

export default ContactUs
