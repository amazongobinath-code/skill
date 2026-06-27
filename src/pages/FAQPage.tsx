import { useState } from 'react';

const faqData = [
  {
    category: 'General',
    items: [
      {
        q: 'What is SkillStorm?',
        a: 'SkillStorm is a platform that connects verified workers with companies that need help with survey research, AI model training, data labeling, content moderation, and other remote project-based work. We act as the bridge between project owners who post tasks and skilled individuals who complete them, earning $30–$80/hr based on their skill level.',
      },
      {
        q: 'Who can join SkillStorm?',
        a: 'Currently, SkillStorm is open to U.S. residents who are at least 18 years old and eligible to work in the United States. You must have a valid Social Security Number and a U.S. Driver\'s License for identity verification. We plan to add State ID support and expand to additional countries in the future.',
      },
      {
        q: 'Is SkillStorm free to join?',
        a: 'Yes! Creating an account on SkillStorm is completely free. There are no sign-up fees, monthly subscriptions, or hidden charges. You only need to complete our verification process, and once approved, you can start working immediately.',
      },
      {
        q: 'What types of projects are available?',
        a: 'We offer a wide range of projects including AI chatbot training, image and text annotation, survey participation, search result evaluation, content moderation, audio transcription, translation review, and specialized tasks like healthcare data annotation. New project types are added regularly.',
      },
    ],
  },
  {
    category: 'Verification',
    items: [
      {
        q: 'Why do you need my SSN?',
        a: 'Your SSN is required for IRS W-9 tax reporting purposes. As a paid contractor earning income through SkillStorm, we are legally obligated to report your earnings to the IRS. Your SSN is encrypted with 256-bit SSL encryption and stored on secure, SOC 2 compliant servers. We never share your SSN with third parties. Submitting a fake SSN will result in immediate and permanent rejection.',
      },
      {
        q: 'Why do you need my Driver\'s License?',
        a: 'We require your U.S. Driver\'s License (front and back) to verify that you are a real person and a legitimate U.S. resident. This protects both our platform and our client companies from fraud. We use advanced document verification to detect fake, edited, or invalid IDs. Applications with fraudulent documents are permanently rejected. State ID support will be available in a future update.',
      },
      {
        q: 'How long does verification take?',
        a: 'Our verification team reviews all applications within 24–48 hours of submission. You will receive an email notification once your application is approved or if we need additional information. During high-volume periods, verification may take up to 72 hours.',
      },
      {
        q: 'What happens if my application is rejected?',
        a: 'If your application is rejected due to invalid or unreadable documents, you may resubmit with clear, valid documents. However, if your application is rejected due to fraudulent or fake data (fake SSN, edited ID), the rejection is permanent and you will not be able to create a new account.',
      },
    ],
  },
  {
    category: 'Payments',
    items: [
      {
        q: 'How much can I earn?',
        a: 'Workers earn between $30–$80 per hour depending on their skill tier and project type. Entry-level workers start at $30–$40/hr for basic tasks, while expert-level workers on specialized projects like AI training and healthcare annotation can earn $70–$80/hr. Your pay rate increases as you complete more tasks and maintain high quality scores.',
      },
      {
        q: 'How and when do I get paid?',
        a: 'Payments are processed weekly every Friday via direct deposit to your verified U.S. bank account. You will receive your first payment on the Friday following your first completed work week. There is no minimum payout threshold — you get paid for all completed and approved work.',
      },
      {
        q: 'Do I receive tax documents?',
        a: 'Yes. As an independent contractor, you will receive a 1099-NEC form at the end of each tax year (January) for earnings exceeding $600. This is why your SSN is required during registration. We recommend consulting a tax professional for questions about your specific tax obligations.',
      },
    ],
  },
  {
    category: 'Work',
    items: [
      {
        q: 'How many hours can I work?',
        a: 'There is no minimum or maximum hour requirement. You can work as little as 2 hours per week or as much as 40+ hours. The platform is designed for maximum flexibility — log in whenever you want, pick available tasks, and work at your own pace.',
      },
      {
        q: 'Do I need any special equipment?',
        a: 'All you need is a computer (desktop or laptop) with a stable internet connection and a modern web browser (Chrome, Firefox, Safari, or Edge). Some specialized tasks may require headphones for audio work. No special software purchases are needed — all tools are provided within our platform.',
      },
      {
        q: 'What if I do poor quality work?',
        a: 'Quality is critical to our platform. Each task submission is reviewed through automated and manual quality checks. If your quality score drops below 80%, you may receive a warning and additional training. Consistently low-quality work may result in reduced task availability or account suspension. We provide detailed feedback to help you improve.',
      },
    ],
  },
];

const allCategories = ['All', ...faqData.map((c) => c.category)];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const filteredFAQ =
    activeCategory === 'All'
      ? faqData
      : faqData.filter((c) => c.category === activeCategory);

  const toggle = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="faq-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p>
            Everything you need to know about joining SkillStorm, getting
            verified, earning money, and working on projects.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="faq-categories">
          {allCategories.map((cat) => (
            <button
              key={cat}
              className={`faq-cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="faq-content">
          {filteredFAQ.map((category) => (
            <div key={category.category} style={{ marginBottom: 'var(--space-2xl)' }}>
              {activeCategory === 'All' && (
                <h3 style={{ marginBottom: 'var(--space-md)', color: 'var(--color-primary-light)' }}>
                  {category.category}
                </h3>
              )}
              <div className="faq-list">
                {category.items.map((item, i) => {
                  const key = `${category.category}-${i}`;
                  const isOpen = openIndex === key;
                  return (
                    <div key={key} className="glass-card-static faq-item">
                      <button
                        className="faq-question"
                        onClick={() => toggle(key)}
                        aria-expanded={isOpen}
                      >
                        {item.q}
                        <svg
                          className={`faq-chevron ${isOpen ? 'open' : ''}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                        <div className="faq-answer-inner">{item.a}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
