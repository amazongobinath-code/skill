export default function CookiePolicyPage() {
  return (
    <div className="legal-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Cookie <span className="text-gradient">Policy</span>
          </h1>
          <p>
            How SkillStorm uses cookies and similar technologies on our
            platform.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="legal-content">
          <div className="glass-card-static legal-card">
            <p className="last-updated">Last updated: June 15, 2026</p>

            <div className="legal-section">
              <h2>1. What Are Cookies?</h2>
              <p>
                Cookies are small text files that are placed on your device
                (computer, tablet, or mobile phone) when you visit a website.
                They are widely used to make websites work more efficiently,
                provide a better user experience, and give site owners useful
                information about how their site is being used.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. How We Use Cookies</h2>
              <p>SkillStorm uses the following types of cookies:</p>

              <h3>2.1 Essential Cookies</h3>
              <p>
                These cookies are necessary for the platform to function
                properly. They enable core features like account authentication,
                session management, and security protections. Without these
                cookies, the Services cannot operate.
              </p>
              <ul>
                <li><strong>Session ID</strong> — Maintains your login session while you use the platform</li>
                <li><strong>CSRF Token</strong> — Protects against cross-site request forgery attacks</li>
                <li><strong>Security Cookies</strong> — Detect and prevent fraudulent activity</li>
              </ul>

              <h3>2.2 Functional Cookies</h3>
              <p>
                These cookies remember your preferences and settings to provide
                a personalized experience:
              </p>
              <ul>
                <li><strong>Language Preferences</strong> — Remembers your preferred language</li>
                <li><strong>Theme Settings</strong> — Stores your display preferences</li>
                <li><strong>Form Data</strong> — Saves partially completed form data to prevent data loss</li>
              </ul>

              <h3>2.3 Analytics Cookies</h3>
              <p>
                We use analytics cookies to understand how users interact with
                our platform. This helps us improve features, fix issues, and
                optimize performance:
              </p>
              <ul>
                <li><strong>Page Views</strong> — Tracks which pages are visited and how often</li>
                <li><strong>User Flow</strong> — Understands how users navigate through the platform</li>
                <li><strong>Performance Metrics</strong> — Measures page load times and identifies bottlenecks</li>
              </ul>
              <p>
                Analytics data is aggregated and anonymized. We do not use
                analytics cookies to identify individual users.
              </p>

              <h3>2.4 Marketing Cookies</h3>
              <p>
                We may use limited marketing cookies to show relevant
                information about SkillStorm on third-party sites. These cookies
                do not track your personal browsing activity. You can opt out of
                marketing cookies at any time through your browser settings.
              </p>
            </div>

            <div className="legal-section">
              <h2>3. Third-Party Cookies</h2>
              <p>
                Some cookies on our platform are set by third-party services
                that we use:
              </p>
              <ul>
                <li><strong>Google Analytics</strong> — Website usage analytics (anonymized)</li>
                <li><strong>Stripe</strong> — Payment processing security</li>
                <li><strong>Cloudflare</strong> — Security and performance optimization</li>
              </ul>
              <p>
                These third parties have their own privacy policies governing
                how they use the information collected through their cookies.
              </p>
            </div>

            <div className="legal-section">
              <h2>4. Managing Cookies</h2>
              <p>
                You can control and manage cookies in several ways:
              </p>
              <ul>
                <li><strong>Browser Settings</strong> — Most browsers allow you to view, delete, and block cookies through settings. Note that blocking essential cookies may prevent the platform from functioning</li>
                <li><strong>Platform Settings</strong> — You can manage non-essential cookie preferences in your account settings once logged in</li>
                <li><strong>Opt-Out Links</strong> — Google Analytics opt-out: tools.google.com/dlpage/gaoptout</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>5. Cookie Retention</h2>
              <p>
                Different cookies have different lifespans:
              </p>
              <ul>
                <li><strong>Session Cookies</strong> — Deleted when you close your browser</li>
                <li><strong>Persistent Cookies</strong> — Remain on your device for a set period (typically 30 days to 1 year)</li>
                <li><strong>Authentication Cookies</strong> — Expire after 30 days or when you log out</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>6. Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect
                changes in technology, legislation, or our data practices. We
                will notify you of significant changes through email or
                platform notification.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Contact</h2>
              <p>
                For questions about our use of cookies, contact us at:
              </p>
              <p>
                <strong>SkillStorm, Inc.</strong><br />
                Privacy Team<br />
                123 Innovation Drive, Suite 400<br />
                Austin, TX 78701, USA<br />
                Email: privacy@skillstorm.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
