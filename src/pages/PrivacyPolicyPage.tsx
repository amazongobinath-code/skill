export default function PrivacyPolicyPage() {
  return (
    <div className="legal-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p>
            How SkillStorm collects, uses, protects, and handles your personal
            information.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="legal-content">
          <div className="glass-card-static legal-card">
            <p className="last-updated">Last updated: June 15, 2026</p>

            <div className="legal-section">
              <h2>1. Introduction</h2>
              <p>
                SkillStorm, Inc. ("SkillStorm," "we," "us," or "our") is
                committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your
                information when you use our platform, website, and related
                services (collectively, the "Services").
              </p>
              <p>
                By accessing or using our Services, you agree to the collection
                and use of information in accordance with this Privacy Policy.
                If you do not agree with the terms of this Privacy Policy,
                please do not access or use our Services.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. Information We Collect</h2>

              <h3>2.1 Personal Information</h3>
              <p>We collect the following personal information during registration:</p>
              <ul>
                <li><strong>Full Legal Name</strong> — First and last name as it appears on your government-issued ID</li>
                <li><strong>Email Address</strong> — Used for account authentication, communications, and notifications</li>
                <li><strong>Social Security Number (SSN)</strong> — Required for IRS W-9 tax reporting and identity verification. Your SSN is encrypted with 256-bit AES encryption</li>
                <li><strong>Driver's License</strong> — Front and back images used to verify your identity as a legitimate U.S. person. Images are processed through secure verification systems</li>
                <li><strong>Password</strong> — Stored using industry-standard bcrypt hashing; we never store plain-text passwords</li>
              </ul>

              <h3>2.2 Automatically Collected Information</h3>
              <p>When you use our Services, we automatically collect:</p>
              <ul>
                <li>Device information (browser type, operating system, device identifiers)</li>
                <li>IP address and approximate geographic location</li>
                <li>Usage data (pages visited, features used, time spent on platform)</li>
                <li>Cookies and similar tracking technologies (see our Cookie Policy)</li>
              </ul>

              <h3>2.3 Work-Related Information</h3>
              <ul>
                <li>Task completion history and quality scores</li>
                <li>Payment and earnings records</li>
                <li>Communication logs with support team</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>3. How We Use Your Information</h2>
              <p>We use the collected information for the following purposes:</p>
              <ul>
                <li><strong>Identity Verification</strong> — To confirm you are a real U.S. person eligible to work on our platform. Fake, edited, or invalid documents result in permanent rejection</li>
                <li><strong>Tax Compliance</strong> — To generate IRS W-9 forms and 1099-NEC tax documents as legally required for contractor payments</li>
                <li><strong>Account Management</strong> — To create and maintain your worker account, process payments, and communicate with you</li>
                <li><strong>Platform Improvement</strong> — To analyze usage patterns, improve features, and enhance user experience</li>
                <li><strong>Security</strong> — To detect fraud, prevent unauthorized access, and protect platform integrity</li>
                <li><strong>Legal Compliance</strong> — To comply with applicable laws, regulations, and legal processes</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>4. Data Security</h2>
              <p>
                We implement enterprise-grade security measures to protect your
                personal information:
              </p>
              <ul>
                <li><strong>Encryption</strong> — All sensitive data (SSN, DL images) is encrypted with 256-bit AES encryption at rest and TLS 1.3 in transit</li>
                <li><strong>Access Controls</strong> — Only authorized personnel with a legitimate business need can access sensitive data, subject to strict audit logging</li>
                <li><strong>SOC 2 Compliance</strong> — Our infrastructure meets SOC 2 Type II security standards</li>
                <li><strong>Regular Audits</strong> — We conduct regular security audits and penetration testing</li>
                <li><strong>Data Minimization</strong> — We only collect information that is necessary for the stated purposes</li>
              </ul>
              <p>
                While we implement robust safeguards, no method of electronic
                storage or transmission is 100% secure. We cannot guarantee
                absolute security but are committed to protecting your data
                using industry best practices.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. Data Sharing & Disclosure</h2>
              <p>
                We do <strong>not</strong> sell your personal information. We may
                share your information only in the following circumstances:
              </p>
              <ul>
                <li><strong>Tax Authorities</strong> — We share necessary information with the IRS as legally required for tax reporting</li>
                <li><strong>Identity Verification Providers</strong> — We use trusted third-party services to verify your Driver's License and SSN. These providers are contractually bound to protect your data</li>
                <li><strong>Payment Processors</strong> — We share necessary information with our payment processor to facilitate direct deposit payments</li>
                <li><strong>Legal Requirements</strong> — We may disclose information if required by law, subpoena, court order, or government request</li>
                <li><strong>Business Transfers</strong> — In the event of a merger, acquisition, or asset sale, your data may be transferred as part of the transaction</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>6. Data Retention</h2>
              <p>
                We retain your personal information for as long as your account
                is active or as needed to provide you with our Services.
                Specifically:
              </p>
              <ul>
                <li>Account data is retained for the life of your account plus 7 years (IRS requirement)</li>
                <li>Driver's License images are retained for 90 days after verification, then securely deleted</li>
                <li>SSN data is retained as required for ongoing tax reporting obligations</li>
                <li>Task and payment records are retained for 7 years per IRS guidelines</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>7. Your Rights</h2>
              <p>Depending on your jurisdiction, you may have the right to:</p>
              <ul>
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your personal data (subject to legal retention requirements)</li>
                <li>Object to or restrict certain processing of your data</li>
                <li>Request portability of your data</li>
                <li>Opt out of marketing communications</li>
              </ul>
              <p>
                To exercise any of these rights, contact us at{' '}
                <strong>privacy@skillstorm.com</strong>.
              </p>
            </div>

            <div className="legal-section">
              <h2>8. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our data
                practices, contact us at:
              </p>
              <p>
                <strong>SkillStorm, Inc.</strong><br />
                Privacy Team<br />
                123 Innovation Drive, Suite 400<br />
                Austin, TX 78701, USA<br />
                Email: privacy@skillstorm.com<br />
                Phone: +1 (800) 555-STORM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
