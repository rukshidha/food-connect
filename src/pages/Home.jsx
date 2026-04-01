// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";
import "../index.css";
import { useEffect } from "react";

function Home() {
  const navigate = useNavigate();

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

    // Cleanup
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80",
      desc: "Share surplus meals with organizations in need.",
    },
    {
      img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
      desc: "Connect donors, NGOs, and communities.",
    },
    {
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      desc: "Track donations in one dashboard.",
    },
  ];

  return (
    <div className="container-fulid px-0">

      {/* HERO */}
      <section className="hero-section position-relative">

        {/* PARTICLES */}
        <div className="particles"></div>

        {/* BACKGROUND IMAGE */}
        <div className="hero-bg"></div>

        {/* GLASS CONTENT */}
        <div className="hero-glass text-center p-4">
          <h1 className="hero-title mb-3">
            <span className="typing-loop">FoodConnect</span>
          </h1>

          <p className="hero-text mb-4">
            <span className="typing-loop delay">Share food. Build connections.</span>
          </p>

          <div className="hero-buttons d-flex justify-content-center gap-3">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/register")}
            >
              Register
            </button>

            <button
              className="btn btn-light"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-fluid px-5 my-5">
        <h2 className="text-center mb-5 fw-bold fade-in">
          Why Choose FoodConnect?
        </h2>

        <div className="row g-4">
          {features.map((f, i) => (
            <div className="col-lg-4 col-md-6 fade-in" key={i}>
              <div className="feature-card position-relative overflow-hidden rounded-4 shadow-sm">
                <div
                  className="feature-image w-100 h-100"
                  style={{
                    backgroundImage: `url(${f.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "250px",
                  }}
                >
                  <div className="feature-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center text-white p-3"
                       style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                  >
                    <p className="text-center">{f.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;