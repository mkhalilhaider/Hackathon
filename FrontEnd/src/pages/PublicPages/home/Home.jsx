import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Your Family's Health Records, Simplified & Secure</h1>
            <p>
              Centralize your family's medical history, prescriptions, and health data in one intelligent platform. 
              AI-powered insights help you understand medical documents and make informed healthcare decisions with confidence.
            </p>
            <Link to="/signup" className="cta-button">
              Get Started Free
            </Link>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
              alt="Family Healthcare Management"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-title">
          <h2>Why Choose HealthMate?</h2>
          <p>Complete healthcare management solution designed for modern families</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Centralized Health Records</h3>
            <p>
              Organize all family members' medical histories, lab reports, prescriptions, 
              and vaccination records in one secure digital hub accessible 24/7.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Document Analysis</h3>
            <p>
              Upload medical PDFs and get instant AI-powered summaries, key findings, 
              and plain-language explanations of complex medical terminology.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍👩‍👧‍👦</div>
            <h3>Multi-Member Profiles</h3>
            <p>
              Create and manage separate health profiles for each family member with 
              personalized dashboards and health tracking.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Bank-Level Security</h3>
            <p>
              Military-grade encryption protects your sensitive medical data with 
              HIPAA-compliant storage and secure cloud backup.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <div className="section-title">
            <h2>Intelligent Healthcare Management at Your Fingertips</h2>
            <p>Experience the future of family health record management</p>
          </div>
          <div className="benefit-item">
            <div className="benefit-content">
              <h3>AI-Powered PDF Analysis</h3>
              <p>
                Simply upload medical reports, lab results, or prescriptions in PDF format. 
                Our advanced AI instantly extracts key information, highlights critical findings, 
                and translates medical jargon into easy-to-understand insights.
              </p>
              <Link to="/signup" className="cta-button">
                Try AI Analysis
              </Link>
            </div>
            <div className="benefit-image">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
                alt="AI Medical Document Analysis"
              />
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-image">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
                alt="Family Health Management"
              />
            </div>
            <div className="benefit-content">
              <h3>Complete Family Health Dashboard</h3>
              <p>
                Create individual profiles for every family member. Track medications, 
                allergies, emergency contacts, blood types, and chronic conditions. 
                Access complete health histories instantly when you need them most.
              </p>
              <Link to="/signup" className="cta-button">
                Start Managing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
