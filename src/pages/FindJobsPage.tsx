import { useState } from 'react';
import { Link } from 'react-router-dom';

const jobs = [
  {
    title: 'AI Chatbot Response Evaluator',
    desc: 'Rate and improve AI chatbot responses for accuracy, helpfulness, and safety. No coding required — just strong English skills and attention to detail.',
    tags: ['AI Training', 'English', 'Remote'],
    pay: '$55–$70/hr',
    type: 'Part-time / Full-time',
    badge: 'featured' as const,
  },
  {
    title: 'Image Annotation Specialist',
    desc: 'Label and annotate images for computer vision datasets. Identify objects, draw bounding boxes, and classify visual elements across diverse image sets.',
    tags: ['Data Labeling', 'Visual', 'Flexible'],
    pay: '$35–$50/hr',
    type: 'Flexible Hours',
    badge: 'new' as const,
  },
  {
    title: 'Consumer Survey Panelist',
    desc: 'Participate in paid market research surveys from top brands. Share your opinions on products, services, and advertising campaigns.',
    tags: ['Survey', 'Market Research', 'Easy Start'],
    pay: '$30–$40/hr',
    type: 'On-demand',
    badge: 'new' as const,
  },
  {
    title: 'LLM Training Data Writer',
    desc: 'Write high-quality prompts and responses to train large language models. Requires excellent writing skills and subject matter expertise in one or more fields.',
    tags: ['AI Training', 'Writing', 'Expert'],
    pay: '$65–$80/hr',
    type: 'Project-based',
    badge: 'urgent' as const,
  },
  {
    title: 'Search Result Quality Rater',
    desc: 'Evaluate search engine results for relevance, accuracy, and quality. Help improve search algorithms by providing human feedback on result rankings.',
    tags: ['Search Eval', 'Analytical', 'Remote'],
    pay: '$40–$55/hr',
    type: 'Part-time',
    badge: 'featured' as const,
  },
  {
    title: 'Video Content Moderator',
    desc: 'Review user-generated video content for policy compliance and safety standards. Flag inappropriate content and ensure platform guidelines are met.',
    tags: ['Content Review', 'Safety', 'Training Provided'],
    pay: '$35–$45/hr',
    type: 'Full-time',
    badge: 'new' as const,
  },
  {
    title: 'Spanish–English Translation Reviewer',
    desc: 'Review and improve machine-translated content between Spanish and English. Ensure translations are natural, accurate, and culturally appropriate.',
    tags: ['Translation', 'Bilingual', 'Quality'],
    pay: '$45–$60/hr',
    type: 'Flexible Hours',
    badge: 'featured' as const,
  },
  {
    title: 'Audio Transcription Specialist',
    desc: 'Transcribe and annotate audio recordings for speech recognition training. Handle diverse accents, background noise scenarios, and multi-speaker conversations.',
    tags: ['Transcription', 'Audio', 'Detail-Oriented'],
    pay: '$35–$50/hr',
    type: 'Flexible Hours',
    badge: 'new' as const,
  },
  {
    title: 'Healthcare Data Annotator',
    desc: 'Annotate medical text data for healthcare AI models. Requires medical terminology knowledge. HIPAA training provided upon onboarding.',
    tags: ['Healthcare', 'Specialized', 'High Pay'],
    pay: '$60–$80/hr',
    type: 'Project-based',
    badge: 'urgent' as const,
  },
];

const categories = ['All', 'AI Training', 'Survey', 'Data Labeling', 'Content Review', 'Translation'];

export default function FindJobsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredJobs =
    activeCategory === 'All'
      ? jobs
      : jobs.filter((j) => j.tags.some((t) => t.toLowerCase().includes(activeCategory.toLowerCase())));

  return (
    <div className="jobs-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <div className="hero-badge">
            <span className="badge-dot" />
            {jobs.length} Active Openings
          </div>
          <h1>
            Find Your Next <span className="text-gradient">Opportunity</span>
          </h1>
          <p>
            Browse high-paying survey, AI training, and data labeling projects.
            All positions are remote with flexible hours. Sign up to apply.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="jobs-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`faq-cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="jobs-grid">
          {filteredJobs.map((job, i) => (
            <div key={i} className="glass-card job-card">
              <div className="job-card-header">
                <h3>{job.title}</h3>
                <span className={`job-badge ${job.badge}`}>
                  {job.badge === 'urgent' ? '🔥 Urgent' : job.badge === 'featured' ? '⭐ Featured' : '🆕 New'}
                </span>
              </div>
              <p>{job.desc}</p>
              <div className="job-tags">
                {job.tags.map((tag, j) => (
                  <span key={j} className="job-tag">{tag}</span>
                ))}
              </div>
              <div className="job-meta">
                <span className="job-pay">{job.pay}</span>
                <span className="job-type">🕐 {job.type}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Want to apply? Create your account and get verified first.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Register to Apply
          </Link>
        </div>
      </section>
    </div>
  );
}
