import { useState } from 'react';
import { Link } from 'react-router-dom';

const helpCategories = [
  {
    icon: '🚀',
    title: 'Getting Started',
    desc: 'New to SkillStorm? Learn how to set up your account and start earning.',
    links: [
      { text: 'How to create an account', href: '/how-it-works' },
      { text: 'Identity verification guide', href: '/faq' },
      { text: 'Understanding skill tiers', href: '/how-it-works' },
      { text: 'Your first task walkthrough', href: '/how-it-works' },
    ],
  },
  {
    icon: '💰',
    title: 'Payments & Earnings',
    desc: 'Questions about pay rates, payment schedules, and tax documents.',
    links: [
      { text: 'When do I get paid?', href: '/faq' },
      { text: 'Pay rate breakdown by tier', href: '/how-it-works' },
      { text: 'Setting up direct deposit', href: '/faq' },
      { text: 'Tax documents (1099-NEC)', href: '/faq' },
    ],
  },
  {
    icon: '🔐',
    title: 'Account & Security',
    desc: 'Manage your account settings, password, and security preferences.',
    links: [
      { text: 'Reset your password', href: '/login' },
      { text: 'Update personal information', href: '/faq' },
      { text: 'Two-factor authentication', href: '/faq' },
      { text: 'Data privacy & encryption', href: '/privacy' },
    ],
  },
  {
    icon: '📋',
    title: 'Tasks & Projects',
    desc: 'Learn how to find, complete, and submit tasks on the platform.',
    links: [
      { text: 'Browsing available tasks', href: '/find-jobs' },
      { text: 'Quality score guidelines', href: '/faq' },
      { text: 'Task submission process', href: '/how-it-works' },
      { text: 'Handling task disputes', href: '/contact' },
    ],
  },
  {
    icon: '⚙️',
    title: 'Technical Support',
    desc: 'Having technical issues? Find solutions to common problems.',
    links: [
      { text: 'Supported browsers & devices', href: '/faq' },
      { text: 'File upload troubleshooting', href: '/faq' },
      { text: 'Platform performance issues', href: '/contact' },
      { text: 'Report a bug', href: '/contact' },
    ],
  },
  {
    icon: '📜',
    title: 'Policies & Legal',
    desc: 'Review our platform policies, terms, and compliance information.',
    links: [
      { text: 'Terms of Service', href: '/terms' },
      { text: 'Privacy Policy', href: '/privacy' },
      { text: 'Cookie Policy', href: '/cookies' },
      { text: 'Compliance & Regulations', href: '/compliance' },
    ],
  },
];

export default function HelpCenterPage() {
  const [search, setSearch] = useState('');

  const filteredCategories = search
    ? helpCategories.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.desc.toLowerCase().includes(search.toLowerCase()) ||
          c.links.some((l) => l.text.toLowerCase().includes(search.toLowerCase()))
      )
    : helpCategories;

  return (
    <div className="help-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            Help <span className="text-gradient">Center</span>
          </h1>
          <p>
            Find answers, guides, and support resources to make the most of your
            SkillStorm experience.
          </p>

          <div className="help-search">
            <svg
              className="help-search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="form-input"
              placeholder="Search for help topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="help-grid">
          {filteredCategories.map((cat, i) => (
            <div key={i} className="glass-card help-card">
              <div className="help-card-icon">{cat.icon}</div>
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
              <div className="help-card-links">
                {cat.links.map((link, j) => (
                  <Link key={j} to={link.href}>
                    → {link.text}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              No results found for "{search}".
            </p>
            <p style={{ color: 'var(--text-muted)', marginTop: 'var(--space-sm)' }}>
              Try a different search term or{' '}
              <Link to="/contact" style={{ color: 'var(--color-primary)' }}>
                contact support
              </Link>
              .
            </p>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: 'var(--space-3xl)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
            Can't find what you're looking for?
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  );
}
