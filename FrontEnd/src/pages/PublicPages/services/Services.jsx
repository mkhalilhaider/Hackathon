import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-container">
      <section className="services-hero">
        <h1>Powerful Features for Complete Health Management</h1>
        <p>
          Everything your family needs to organize, understand, and manage medical records. 
          AI-powered analysis, secure storage, and intelligent dashboards—all in one platform.
        </p>
      </section>

      <div className="services-grid">
        <div className="service-card">
          <div className="service-image">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
              alt="AI Medical PDF Analysis"
            />
          </div>
          <div className="service-content">
            <h3>AI-Powered PDF Analysis</h3>
            <p>
              Upload any medical PDF—lab reports, prescriptions, discharge summaries—and 
              receive instant AI-generated insights and plain-language explanations.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Instant medical document parsing</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Key findings extraction</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Medical jargon translation</span>
              </div>
            </div>
          </div>
        </div>

        <div className="service-card">
          <div className="service-image">
            <img
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
              alt="Family Health Dashboard"
            />
          </div>
          <div className="service-content">
            <h3>Multi-Member Health Profiles</h3>
            <p>
              Create individual health profiles for each family member with complete medical 
              histories, medications, allergies, and emergency contact information.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Unlimited family member profiles</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Complete health history tracking</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Medication & allergy alerts</span>
              </div>
            </div>
          </div>
        </div>

        <div className="service-card">
          <div className="service-image">
            <img
              src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"
              alt="Secure Cloud Storage"
            />
          </div>
          <div className="service-content">
            <h3>Bank-Level Secure Storage</h3>
            <p>
              Military-grade encryption and HIPAA-compliant cloud storage ensure your 
              sensitive medical documents are always protected and accessible only to you.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>256-bit AES encryption</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Automatic cloud backup</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>HIPAA compliance certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="pricing-section">
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose the plan that's right for your family's health management needs</p>
        
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price">
              Free<span>/forever</span>
            </div>
            <ul className="features-list">
              <li>1 Family Member Profile</li>
              <li>500MB Document Storage</li>
              <li>3 AI PDF Analyses/month</li>
              <li>Basic Health Dashboard</li>
              <li>Email Support</li>
            </ul>
            <Link to="/signup" className="cta-button">
              Get Started Free
            </Link>
          </div>

          <div className="pricing-card popular">
            <div className="popular-badge">Most Popular</div>
            <h3>Family Plan</h3>
            <div className="price">
              $12.99<span>/month</span>
            </div>
            <ul className="features-list">
              <li>Up to 6 Family Members</li>
              <li>10GB Secure Storage</li>
              <li>Unlimited AI PDF Analysis</li>
              <li>Advanced Health Insights</li>
              <li>Priority Email Support</li>
              <li>Export & Share Features</li>
            </ul>
            <Link to="/signup" className="cta-button">
              Start 14-Day Free Trial
            </Link>
          </div>

          <div className="pricing-card">
            <h3>Premium</h3>
            <div className="price">
              $24.99<span>/month</span>
            </div>
            <ul className="features-list">
              <li>Unlimited Family Members</li>
              <li>100GB Secure Storage</li>
              <li>Advanced AI Features</li>
              <li>Custom Health Reports</li>
              <li>24/7 Phone Support</li>
              <li>Dedicated Account Manager</li>
              <li>API Access</li>
            </ul>
            <Link to="/signup" className="cta-button">
              Start 30-Day Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;