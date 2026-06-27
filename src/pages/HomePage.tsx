import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const revealRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLDivElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <div className="page-enter">
      {/* ========== HERO ========== */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-particles">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="particle" />
            ))}
          </div>
        </div>

        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot" />
              Now Hiring — Remote Positions Available
            </div>

            <h1>
              Get Paid{' '}
              <span className="text-gradient-gold">$30–$80/hr</span>
              <br />
              for Survey &amp; AI Training Jobs
            </h1>

            <p className="hero-subtitle">
              Join SkillStorm and work on real projects from top companies.
              Complete surveys, label data, and train AI models — all from the
              comfort of your home, on your own schedule.
            </p>

            <div className="hero-cta">
              <Link to="/register" className="btn btn-primary btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                Start Earning Now
              </Link>
              <Link to="/how-it-works" className="btn btn-secondary btn-lg">
                Learn More
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <h3 className="text-gradient">10K+</h3>
                <p>Verified Workers</p>
              </div>
              <div className="hero-stat">
                <h3 className="text-gradient">500+</h3>
                <p>Active Projects</p>
              </div>
              <div className="hero-stat">
                <h3 className="text-gradient">$2M+</h3>
                <p>Paid Out</p>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-image-glow" />
            <img
              src="/hero-image.png"
              alt="Professionals working on AI training and survey projects at SkillStorm"
              loading="eager"
            />
          </div>
        </div>
      </section>



      {/* ========== JOB CATEGORIES ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal" ref={addRevealRef}>
            <h2>
              Explore <span className="text-gradient">Job Categories</span>
            </h2>
            <p>
              We offer a wide range of project-based opportunities across
              multiple domains. Find what fits your expertise.
            </p>
          </div>

          <div className="categories-grid">
            {[
              {
                icon: '🏷️',
                title: 'Data Labeling',
                desc: 'Annotate images, text, and video to train machine learning models.',
                pay: '$35–$55/hr',
              },
              {
                icon: '📊',
                title: 'Survey Research',
                desc: 'Participate in structured surveys for market research and product studies.',
                pay: '$30–$45/hr',
              },
              {
                icon: '🤖',
                title: 'AI Model Training',
                desc: 'Provide human feedback to improve conversational AI and language models.',
                pay: '$50–$80/hr',
              },
              {
                icon: '📝',
                title: 'Content Review',
                desc: 'Review and moderate content for quality assurance and safety standards.',
                pay: '$30–$50/hr',
              },
              {
                icon: '🔍',
                title: 'Search Evaluation',
                desc: 'Evaluate search engine results to improve relevance and accuracy.',
                pay: '$35–$55/hr',
              },
              {
                icon: '🌐',
                title: 'Translation & Localization',
                desc: 'Translate and adapt content across languages for global audiences.',
                pay: '$40–$65/hr',
              },
            ].map((cat, i) => (
              <div
                key={i}
                className="glass-card category-card reveal"
                ref={addRevealRef}
              >
                <div className="category-icon">{cat.icon}</div>
                <h4>{cat.title}</h4>
                <p>{cat.desc}</p>
                <div className="category-pay">{cat.pay}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PAY & BENEFITS ========== */}
      <section className="section pay-section">
        <div className="container">
          <div className="section-header reveal" ref={addRevealRef}>
            <h2>
              Competitive <span className="text-gradient-gold">Pay</span> &amp;
              Benefits
            </h2>
            <p>
              Earn top dollar for your skills. Our pay scales based on project
              complexity and your experience level.
            </p>
          </div>

          <div className="pay-grid">
            <div className="glass-card-static pay-display reveal" ref={addRevealRef}>
              <div className="pay-amount">$30–$80</div>
              <div className="pay-label">Per Hour, Based on Skill Level</div>
              <div className="pay-range">
                <div className="pay-tier">
                  <span>Entry Level</span>
                  <span>$30–$40/hr</span>
                </div>
                <div className="pay-tier">
                  <span>Intermediate</span>
                  <span>$40–$55/hr</span>
                </div>
                <div className="pay-tier">
                  <span>Advanced</span>
                  <span>$55–$70/hr</span>
                </div>
                <div className="pay-tier">
                  <span>Expert</span>
                  <span>$70–$80/hr</span>
                </div>
              </div>
            </div>

            <div className="benefits-grid reveal" ref={addRevealRef}>
              {[
                {
                  icon: '🕐',
                  title: 'Flexible Hours',
                  desc: 'Work when you want, as much as you want',
                },
                {
                  icon: '🏠',
                  title: '100% Remote',
                  desc: 'Work from anywhere in the world',
                },
                {
                  icon: '💵',
                  title: 'Weekly Payments',
                  desc: 'Get paid every week via direct deposit',
                },
                {
                  icon: '📈',
                  title: 'Skill Growth',
                  desc: 'Level up and unlock higher-paying projects',
                },
                {
                  icon: '🛡️',
                  title: 'Secure Platform',
                  desc: 'Your data is encrypted and protected',
                },
                {
                  icon: '🤝',
                  title: 'Dedicated Support',
                  desc: '24/7 support team to help you succeed',
                },
              ].map((benefit, i) => (
                <div key={i} className="glass-card-static benefit-card">
                  <div className="benefit-icon">{benefit.icon}</div>
                  <div>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== TRUST & SECURITY ========== */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal" ref={addRevealRef}>
            <h2>
               Why <span className="text-gradient">SkillStorm</span> is Secure
            </h2>
            <p>
              We only work with verified, real people. Every worker must pass
              identity verification with genuine documents — fake data is
              automatically detected and rejected.
            </p>
          </div>

          <div className="trust-grid">
            <div className="glass-card trust-card reveal" ref={addRevealRef}>
              <div className="trust-icon">🔐</div>
              <h4>SSN for Tax Compliance</h4>
              <p>
                Your SSN is required for IRS W-9 tax reporting as a paid
                contractor. It's encrypted and securely stored — fake SSNs
                are automatically detected and rejected.
              </p>
            </div>
            <div className="glass-card trust-card reveal" ref={addRevealRef}>
              <div className="trust-icon">🪪</div>
              <h4>DL for Real Person Verification</h4>
              <p>
                We verify your Driver's License to confirm you're a real U.S.
                person. Only valid, authentic IDs are accepted. State ID
                support coming soon.
              </p>
            </div>
            <div className="glass-card trust-card reveal" ref={addRevealRef}>
              <div className="trust-icon">🛡️</div>
              <h4>Zero Tolerance for Fake Data</h4>
              <p>
                Applications with fake, edited, or invalid documents are
                permanently rejected. We only approve real, verified workers
                to maintain platform integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="cta-banner">
        <div className="container reveal" ref={addRevealRef}>
          <h2>
            Join <span className="text-gradient">10,000+</span> Verified Workers
          </h2>
          <p>
            Sign up today and start earning on your own terms. No experience
            required for entry-level positions.
          </p>
          <Link to="/register" className="btn btn-accent btn-lg">
            Create Your Account — It's Free
          </Link>
        </div>
      </section>
    </div>
  );
}
