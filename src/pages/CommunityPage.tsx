import { Link } from 'react-router-dom';

export default function CommunityPage() {
  return (
    <div className="community-page page-enter">
      <section className="inner-hero">
        <div className="container">
          <h1>
            SkillStorm <span className="text-gradient">Community</span>
          </h1>
          <p>
            Connect with thousands of verified workers, share tips, celebrate
            milestones, and grow together on SkillStorm.
          </p>
        </div>
      </section>

      {/* Community Stats */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="community-stats">
          {[
            { value: '10,000+', label: 'Verified Workers', color: 'var(--color-primary)' },
            { value: '45+', label: 'Countries Represented', color: 'var(--color-secondary)' },
            { value: '500K+', label: 'Tasks Completed', color: 'var(--color-accent)' },
            { value: '98%', label: 'Worker Satisfaction', color: 'var(--color-success)' },
          ].map((stat, i) => (
            <div key={i} className="glass-card-static community-stat-card">
              <h3 style={{ color: stat.color }}>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="section-header">
          <h2>Get <span className="text-gradient">Involved</span></h2>
          <p>There are many ways to be part of the SkillStorm community.</p>
        </div>

        <div className="community-grid">
          <div className="glass-card community-card">
            <div className="community-card-icon">💬</div>
            <h3>Worker Forums</h3>
            <p>
              Join discussions with fellow workers. Share strategies for
              completing tasks efficiently, ask questions, and help newcomers
              get started. Our forums are moderated to keep conversations
              productive and supportive.
            </p>
            <Link to="/register" className="btn btn-secondary btn-sm">
              Join the Conversation
            </Link>
          </div>

          <div className="glass-card community-card">
            <div className="community-card-icon">🏆</div>
            <h3>Leaderboards</h3>
            <p>
              See how you rank among other workers. Our weekly and monthly
              leaderboards showcase top earners, highest quality scores, and
              most tasks completed. Top performers receive bonus rewards and
              early access to premium projects.
            </p>
            <Link to="/register" className="btn btn-secondary btn-sm">
              View Leaderboards
            </Link>
          </div>

          <div className="glass-card community-card">
            <div className="community-card-icon">📚</div>
            <h3>Learning Hub</h3>
            <p>
              Level up your skills with free training resources. Access tutorials
              on data labeling best practices, AI training techniques, writing
              quality responses, and more. Complete training modules to unlock
              higher-tier projects.
            </p>
            <Link to="/register" className="btn btn-secondary btn-sm">
              Start Learning
            </Link>
          </div>

          <div className="glass-card community-card">
            <div className="community-card-icon">🎉</div>
            <h3>Events & Webinars</h3>
            <p>
              Attend live webinars and virtual events hosted by SkillStorm.
              Learn from industry experts, get tips from top workers, and
              discover new project opportunities. Events are free for all
              verified workers.
            </p>
            <Link to="/register" className="btn btn-secondary btn-sm">
              See Upcoming Events
            </Link>
          </div>

          <div className="glass-card community-card">
            <div className="community-card-icon">🤝</div>
            <h3>Referral Program</h3>
            <p>
              Earn bonus rewards by referring friends and colleagues to
              SkillStorm. When your referral signs up, gets verified, and
              completes their first task, you both earn a $50 bonus. There's no
              limit to how many people you can refer.
            </p>
            <Link to="/register" className="btn btn-secondary btn-sm">
              Refer a Friend
            </Link>
          </div>

          <div className="glass-card community-card">
            <div className="community-card-icon">📣</div>
            <h3>Feature Requests</h3>
            <p>
              Help shape the future of SkillStorm. Submit feature requests,
              vote on ideas from other community members, and see which features
              are being built next. Your feedback directly impacts our product
              roadmap.
            </p>
            <Link to="/contact" className="btn btn-secondary btn-sm">
              Submit an Idea
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>
            Join the <span className="text-gradient">SkillStorm</span> Community
          </h2>
          <p>
            Create your account today and become part of a growing network of
            verified professionals earning competitive pay.
          </p>
          <Link to="/register" className="btn btn-accent btn-lg">
            Get Started — It's Free
          </Link>
        </div>
      </section>
    </div>
  );
}
