import React, { useEffect } from "react";

function About() {

  // Scroll animation trigger
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="about-page">

      {/* HERO SECTION ✅ FIXED */}
      <div className="about-hero">
        <div className="about-hero-overlay text-center">
          <h1>About FoodConnect</h1>
          <p>Share Food. Build Connections.</p>
        </div>
      </div>

      {/* ABOUT TEXT */}
      <div className="container mt-5 text-center fade-in">
        <p className="lead">
          FoodConnect is a platform dedicated to bridging the gap between surplus 
          food and people who need it most. By connecting donors with NGOs and 
          communities, we reduce food waste and fight hunger.
        </p>
      </div>

      {/* VISION & MISSION */}
      <div className="container mt-5 fade-in">
        <div className="row text-center g-4">
          <div className="col-md-6">
            <div className="glass-card h-100">
              <h2>🌟 Vision</h2>
              <p>
                A world where no food is wasted and no one goes hungry.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="glass-card h-100">
              <h2>🎯 Mission</h2>
              <p>
                To connect donors and communities through a simple, transparent platform.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* IMPACT */}
      <div className="container text-center mt-5 fade-in">
        <h2 className="mb-4">🌍 Our Impact</h2>

        <div className="row g-4">
          <div className="col-md-3 col-6">
            <div className="impact-box">
              <h3>10K+</h3>
              <p>Meals Shared</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="impact-box">
              <h3>500+</h3>
              <p>Donors</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="impact-box">
              <h3>200+</h3>
              <p>Communities</p>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="impact-box">
              <h3>2T+</h3>
              <p>Food Saved</p>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="container mt-5 fade-in text-center">
        <h2 className="mb-4">⚡ How It Works</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="step-box">
              <h4>1️⃣ Donate</h4>
              <p>Share your surplus food easily.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="step-box">
              <h4>2️⃣ Connect</h4>
              <p>We match you with nearby NGOs.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="step-box">
              <h4>3️⃣ Deliver</h4>
              <p>Food reaches people quickly.</p>
            </div>
          </div>
        </div>
      </div>

      {/* VALUES */}
      <div className="container mt-5 text-center fade-in">
        <h2 className="mb-4">💡 Our Values</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="value-box">
              <h5>❤️ Compassion</h5>
              <p>Helping people with kindness.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-box">
              <h5>🔍 Transparency</h5>
              <p>Clear and accountable donations.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-box">
              <h5>🌱 Sustainability</h5>
              <p>Reducing food waste.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container mt-5 mb-5 fade-in">
        <div className="about-cta text-center">
          <h2>Be Part of the Change</h2>
          <p>Join FoodConnect and make a difference today.</p>

          
        </div>
      </div>

    </div>
  );
}

export default About;