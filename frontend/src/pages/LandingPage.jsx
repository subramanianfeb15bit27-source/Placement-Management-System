import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Campus Placement Management System</h1>
          <p className="hero-subtitle">
            A unified, real-time portal bridging students, placement officers, and enterprise recruiters.
          </p>
          <div className="hero-actions">
            <Link to="/student-register" className="btn btn-primary btn-lg">
              Get Started as Student
            </Link>
            <Link to="/admin-login" className="btn btn-outline btn-lg">
              Placement Officer Login
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-title">
          <h2>Platform Features</h2>
          <p>Streamlining every step of your campus placement journey.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Automated Eligibility</h3>
            <p>
              Direct CGPA, department, and backlog criteria verification ensures you only apply for jobs you qualify for.
            </p>
          </div>
          <div className="feature-card">
            <h3>Real-Time Tracking</h3>
            <p>
              Track your applications from initial submission to interview scheduling and final offer updates.
            </p>
          </div>
          <div className="feature-card">
            <h3>Enterprise Directory</h3>
            <p>
              Browse detailed profiles of recruiting companies, salary packages, and technical requirements.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;