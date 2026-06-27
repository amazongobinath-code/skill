import { useState, useEffect } from 'react';
import SkillStormLogo from './SkillStormLogo';

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 400);
    }, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`page-loader ${exiting ? 'exit' : ''}`}>
      <div className="loader-logo">
        <SkillStormLogo size={80} />
      </div>
      <div className="loader-bar-container">
        <div className="loader-bar" />
      </div>
      <div className="loader-text">
        <svg
          className="loader-lock"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>Establishing Secure Connection...</span>
      </div>
    </div>
  );
}
