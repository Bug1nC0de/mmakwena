import { useState } from 'react'
import { HiPhone, HiMail, HiLocationMarker, HiOfficeBuilding } from 'react-icons/hi'

function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Website Enquiry: ${formData.service || 'General'}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    )
    window.location.href = `mailto:mmakwena.projects@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with Mmakwena Projects for enquiries and quotes</p>
          <div className="accent-line"></div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>
                Have a question or need a quote? Reach out to us using the contact details
                below or fill in the form and we'll get back to you.
              </p>

              <div className="contact-detail">
                <div className="icon"><HiOfficeBuilding /></div>
                <div>
                  <strong>Company</strong>
                  <span>Mmakwena Projects (Pty) Ltd</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="icon"><HiPhone /></div>
                <div>
                  <strong>Phone</strong>
                  <span>+27 78 237 3840</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="icon"><HiMail /></div>
                <div>
                  <strong>Email</strong>
                  <span>mmakwena.projects@gmail.com</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="icon"><HiLocationMarker /></div>
                <div>
                  <strong>Location</strong>
                  <span>South Africa</span>
                </div>
              </div>

              <div className="contact-detail" style={{ marginTop: 8 }}>
                <div className="icon" style={{ background: '#f0f0f0' }}><HiOfficeBuilding /></div>
                <div>
                  <strong>Registration Number</strong>
                  <span>2015/329936/07</span>
                </div>
              </div>
            </div>

            <div className="contact-form">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <h3 style={{ color: '#E88A1A', marginBottom: 12 }}>Thank You!</h3>
                  <p>Your email client should have opened. If not, please email us directly at mmakwena.projects@gmail.com</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setSubmitted(false)}
                    style={{ marginTop: 20 }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3>Send Us a Message</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email address"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Service Interest</label>
                    <select name="service" value={formData.service} onChange={handleChange}>
                      <option value="">Select a service</option>
                      <option value="Mining Services">Mining Services</option>
                      <option value="Logistics">Logistics Solutions</option>
                      <option value="Shuttle Services">Shuttle Services</option>
                      <option value="Events Management">Events Management</option>
                      <option value="ICT Consulting">ICT Consulting</option>
                      <option value="Corporate Governance">Corporate Governance</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project or enquiry"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
