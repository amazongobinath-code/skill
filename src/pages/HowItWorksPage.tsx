import { Link } from 'react-router-dom';

export default function HowItWorksPage() {
  return (
    <div className="page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            How <span className="text-gradient">SkillStorm</span> Works
          </h1>
          <p>
            From sign-up to your first paycheck — here's everything you need to
            know about working with SkillStorm.
          </p>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="section">
        <div className="container">
          <div className="steps-grid">
            <div className="glass-card step-card">
              <div className="step-icon">📝</div>
              <div className="step-number">1</div>
              <h3>Create Your Account</h3>
              <p>
                Start by filling out our registration form with your personal
                details. You'll need your full legal name, email address, and a
                secure password. This takes about 2 minutes.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-icon">🔐</div>
              <div className="step-number">2</div>
              <h3>Verify Your Identity</h3>
              <p>
                Provide your SSN for IRS tax compliance and upload your U.S.
                Driver's License (front and back). We verify that you are a
                real, eligible U.S. person. Fake data is automatically rejected.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-icon">✅</div>
              <div className="step-number">3</div>
              <h3>Get Approved</h3>
              <p>
                Our verification team reviews your application within 24–48
                hours. Once approved, you'll receive a confirmation email with
                access to your worker dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* After Approval */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <h2>After You're <span className="text-gradient">Approved</span></h2>
            <p>Here's what happens once your identity is verified and your account is activated.</p>
          </div>

          <div className="steps-grid">
            <div className="glass-card step-card">
              <div className="step-icon">🔍</div>
              <div className="step-number">4</div>
              <h3>Browse Projects</h3>
              <p>
                Access our project marketplace and browse available tasks. Filter
                by category, pay rate, and time commitment. Each project includes
                clear instructions and estimated completion time.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-icon">💼</div>
              <div className="step-number">5</div>
              <h3>Complete Tasks</h3>
              <p>
                Pick tasks that match your skills and complete them at your own
                pace. Our platform provides built-in tools, quality guidelines,
                and real-time feedback to help you succeed.
              </p>
            </div>

            <div className="glass-card step-card">
              <div className="step-icon">💰</div>
              <div className="step-number">6</div>
              <h3>Get Paid Weekly</h3>
              <p>
                Earnings are calculated based on your completed tasks and skill
                tier ($30–$80/hr). Payments are processed every week via direct
                deposit to your verified bank account.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Tiers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Skill <span className="text-gradient-gold">Tiers</span> & Pay</h2>
            <p>Your pay rate increases as you gain experience and demonstrate quality work.</p>
          </div>

          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="glass-card-static" style={{ padding: 'var(--space-2xl)' }}>
              {[
                { tier: 'Entry Level', pay: '$30–$40/hr', desc: 'New workers, basic tasks like surveys and simple labeling', color: '#94a3b8' },
                { tier: 'Intermediate', pay: '$40–$55/hr', desc: 'After 50+ completed tasks with 90%+ quality score', color: '#3b82f6' },
                { tier: 'Advanced', pay: '$55–$70/hr', desc: 'Specialized skills, 200+ tasks, consistent quality', color: '#8b5cf6' },
                { tier: 'Expert', pay: '$70–$80/hr', desc: 'Subject matter experts, AI training, complex projects', color: '#f59e0b' },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    borderLeft: `3px solid ${item.color}`,
                    marginBottom: i < 3 ? '1rem' : 0,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(17, 19, 55, 0.4)',
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.95rem', marginBottom: '2px' }}>{item.tier}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                  </div>
                  <span style={{ color: item.color, fontWeight: 700, fontSize: '1rem', whiteSpace: 'nowrap', marginLeft: '1rem' }}>
                    {item.pay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ callout */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to <span className="text-gradient">Get Started</span>?</h2>
          <p>Join thousands of verified workers earning competitive pay on SkillStorm.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">Create Your Account</Link>
            <Link to="/faq" className="btn btn-secondary btn-lg">Read the FAQ</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
