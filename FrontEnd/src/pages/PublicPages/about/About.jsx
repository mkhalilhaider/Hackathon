import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About HealthMate</h1>
        <p>
          Empowering families to take control of their healthcare journey through intelligent 
          technology. We're transforming how families organize, understand, and manage their 
          medical records with AI-powered insights and secure digital storage.
        </p>
      </section>

      <section className="mission-section">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>
            At HealthMate, we believe healthcare management should be accessible, 
            understandable, and stress-free. We're bridging the gap between complex 
            medical information and everyday families by providing an intelligent, 
            secure platform that simplifies health record management.
          </p>
          <p>
            Our AI-powered PDF analysis instantly decodes medical reports, our family 
            dashboard centralizes all health data, and our bank-level security ensures 
            your sensitive information stays protected. We're not just storing records—we're 
            empowering families to make confident healthcare decisions.
          </p>
        </div>
        <div className="mission-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
            alt="Healthcare Technology Mission"
          />
        </div>
      </section>

      <section className="values-section">
        <div className="section-title">
          <h2>Our Values</h2>
          <p>The principles that guide everything we do</p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🔒</div>
            <h3>Security & Privacy</h3>
            <p>
              Military-grade encryption, HIPAA compliance, and zero-knowledge 
              architecture ensure your medical data remains completely private 
              and secure.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤖</div>
            <h3>AI Innovation</h3>
            <p>
              Cutting-edge artificial intelligence transforms complex medical 
              documents into clear insights, making healthcare information 
              accessible to everyone.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">👨‍👩‍👧‍👦</div>
            <h3>Family First</h3>
            <p>
              Built for real families with multiple members, diverse health needs, 
              and the desire to stay organized without complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="section-title">
          <h2>Built by Healthcare & Technology Experts</h2>
          <p>A passionate team dedicated to revolutionizing family health management</p>
        </div>
        <div className="team-grid">
          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80"
              alt="Medical Technology Expert"
            />
            <h3>Dr. Emily Carter</h3>
            <p>Chief Medical Officer</p>
          </div>
          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80"
              alt="AI Engineering Lead"
            />
            <h3>Sarah Mitchell</h3>
            <p>AI Engineering Lead</p>
          </div>
          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
              alt="Product Director"
            />
            <h3>David Rodriguez</h3>
            <p>Chief Product Officer</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;