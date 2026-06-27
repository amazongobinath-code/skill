import { useState, type FormEvent } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="contact-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p>
            Have a question, feedback, or need support? Our team is here to help
            you 24/7. Reach out and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="contact-grid">
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-sm)' }}>
              We'd Love to Hear From You
            </h2>
            <p>
              Whether you're a worker with questions about your account, a
              company interested in posting projects, or just curious about
              SkillStorm — we're always happy to chat.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon">📧</div>
                <div>
                  <h4>Email Us</h4>
                  <p>support@skillstorm.com</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    We respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+1 (800) 555-STORM</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Mon–Fri, 9 AM – 6 PM EST
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div>
                  <h4>Office</h4>
                  <p>123 Innovation Drive, Suite 400</p>
                  <p>Austin, TX 78701, USA</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">💬</div>
                <div>
                  <h4>Live Chat</h4>
                  <p>Available 24/7 for verified workers</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Login to access live chat support
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card-static contact-form-card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-2xl) 0' }}>
                <div
                  style={{
                    fontSize: '3rem',
                    marginBottom: 'var(--space-md)',
                  }}
                >
                  ✅
                </div>
                <h3 style={{ marginBottom: 'var(--space-sm)' }}>
                  Message Sent!
                </h3>
                <p>
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours at the email address you provided.
                </p>
              </div>
            ) : (
              <>
                <h3 style={{ marginBottom: 'var(--space-lg)' }}>
                  Send Us a Message
                </h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select
                      className="form-input"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                    >
                      <option value="">Select a topic</option>
                      <option value="account">Account & Verification</option>
                      <option value="payments">Payments & Earnings</option>
                      <option value="projects">Projects & Tasks</option>
                      <option value="technical">Technical Support</option>
                      <option value="business">Business / Partnerships</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-input"
                      placeholder="Describe your question or issue in detail..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
