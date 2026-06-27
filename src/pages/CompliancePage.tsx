export default function CompliancePage() {
  return (
    <div className="legal-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Compliance & <span className="text-gradient">Regulations</span>
          </h1>
          <p>
            SkillStorm's commitment to legal compliance, data protection, and
            industry regulations.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="legal-content">
          <div className="glass-card-static legal-card">
            <p className="last-updated">Last updated: June 15, 2026</p>

            <div className="legal-section">
              <h2>1. Our Commitment</h2>
              <p>
                SkillStorm is committed to operating in full compliance with all
                applicable federal, state, and local laws and regulations. We
                maintain rigorous internal policies and undergo regular audits
                to ensure that our platform, data practices, and business
                operations meet or exceed legal requirements.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. Tax Compliance (IRS)</h2>
              <p>
                As a platform that pays independent contractors, SkillStorm
                complies with all IRS requirements:
              </p>
              <ul>
                <li><strong>W-9 Collection</strong> — We collect valid SSNs from all workers for W-9 tax identification purposes before any payments are made</li>
                <li><strong>1099-NEC Reporting</strong> — We issue 1099-NEC forms to all workers who earn $600 or more annually, as required by federal tax law</li>
                <li><strong>Backup Withholding</strong> — In cases where a valid TIN is not provided, we apply backup withholding as required by the IRS</li>
                <li><strong>Record Retention</strong> — We retain all tax-related records for a minimum of 7 years per IRS guidelines</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>3. Identity Verification</h2>
              <p>
                SkillStorm performs identity verification on all workers to
                prevent fraud and ensure platform integrity:
              </p>
              <ul>
                <li><strong>SSN Verification</strong> — Social Security Numbers are verified against government databases to confirm authenticity. Fake SSNs are automatically detected and rejected</li>
                <li><strong>Document Verification</strong> — Driver's Licenses are verified using advanced document authentication technology that detects tampering, editing, and fraudulent documents</li>
                <li><strong>Sanctions Screening</strong> — All applicants are screened against OFAC sanctions lists and other government watchlists</li>
                <li><strong>Ongoing Monitoring</strong> — We conduct periodic re-verification to ensure continued compliance</li>
              </ul>
              <p>
                <strong>Zero Tolerance Policy:</strong> Applications containing
                fake, stolen, or fraudulent identity information are permanently
                rejected and may be reported to appropriate law enforcement
                agencies.
              </p>
            </div>

            <div className="legal-section">
              <h2>4. Data Protection & Security</h2>
              <p>
                We implement comprehensive security measures aligned with
                industry standards:
              </p>
              <ul>
                <li><strong>SOC 2 Type II</strong> — Our infrastructure and data handling procedures are audited annually for security, availability, and confidentiality</li>
                <li><strong>256-bit AES Encryption</strong> — All sensitive data (SSN, DL images) is encrypted at rest using AES-256</li>
                <li><strong>TLS 1.3</strong> — All data in transit is encrypted using the latest TLS protocol</li>
                <li><strong>CCPA Compliance</strong> — We comply with the California Consumer Privacy Act, including data access and deletion rights for California residents</li>
                <li><strong>Regular Penetration Testing</strong> — We engage third-party security firms to conduct quarterly penetration tests</li>
                <li><strong>Incident Response Plan</strong> — We maintain a documented incident response plan with notification procedures in case of a data breach</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>5. Employment & Labor Law</h2>
              <p>
                SkillStorm operates in compliance with applicable employment
                and labor regulations:
              </p>
              <ul>
                <li><strong>Independent Contractor Classification</strong> — Our worker relationship structure is designed to comply with IRS guidelines and DOL standards for independent contractor classification</li>
                <li><strong>Anti-Discrimination</strong> — We do not discriminate based on race, color, religion, sex, national origin, age, disability, or any other protected characteristic</li>
                <li><strong>Equal Opportunity</strong> — Our platform is open to all eligible U.S. residents who pass identity verification, regardless of background</li>
                <li><strong>Minor Protection</strong> — Workers must be at least 18 years old. We verify age through Driver's License checks</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>6. Anti-Fraud Measures</h2>
              <p>
                SkillStorm employs multiple layers of fraud prevention:
              </p>
              <ul>
                <li><strong>Automated Document Analysis</strong> — AI-powered systems analyze submitted documents for signs of tampering, photoshopping, or forgery</li>
                <li><strong>Duplicate Detection</strong> — Systems to detect and prevent multiple account creation using the same identity</li>
                <li><strong>Behavioral Analysis</strong> — Monitoring for suspicious activity patterns that may indicate fraudulent use</li>
                <li><strong>Quality Assurance</strong> — Task output verification to detect bot-generated or AI-generated work when human evaluation is required</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>7. Regulatory Updates</h2>
              <p>
                SkillStorm actively monitors changes in relevant regulations
                and updates our practices accordingly. Key areas we monitor
                include:
              </p>
              <ul>
                <li>IRS reporting requirements and thresholds</li>
                <li>State and federal data privacy laws</li>
                <li>Independent contractor classification guidelines</li>
                <li>Digital identity verification standards</li>
                <li>AI and data annotation industry regulations</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>8. Reporting Concerns</h2>
              <p>
                If you believe SkillStorm is not in compliance with any
                applicable regulation, or if you wish to report suspicious
                activity on the platform, please contact:
              </p>
              <p>
                <strong>SkillStorm Compliance Team</strong><br />
                Email: compliance@skillstorm.com<br />
                Phone: +1 (800) 555-STORM ext. 3<br />
                123 Innovation Drive, Suite 400<br />
                Austin, TX 78701, USA
              </p>
              <p>
                All reports are taken seriously and investigated promptly. We
                protect whistleblowers and those who report concerns in good
                faith from retaliation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
