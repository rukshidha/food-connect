import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';

function Testimonials() {
  const testimonials = [
    { img: "https://randomuser.me/api/portraits/women/44.jpg", quote: "FoodConnect made donating so easy and rewarding!", name: "Sarah K." },
    { img: "https://randomuser.me/api/portraits/men/32.jpg", quote: "Thanks to FoodConnect, we never run out of food for our ashram.", name: "Rajesh M." },
    { img: "https://randomuser.me/api/portraits/women/68.jpg", quote: "A wonderful platform that bridges the gap between donors and those in need.", name: "Priya S." },
    { img: "https://randomuser.me/api/portraits/men/45.jpg", quote: "The dashboard makes tracking donations so simple and intuitive.", name: "Arjun P." },
    { img: "https://randomuser.me/api/portraits/women/52.jpg", quote: "I love how FoodConnect reduces food waste and helps communities.", name: "Meera L." },
    { img: "https://randomuser.me/api/portraits/men/60.jpg", quote: "Highly recommend for anyone who wants to donate food responsibly.", name: "Vikram D." },
    { img: "https://randomuser.me/api/portraits/women/20.jpg", quote: "Such a user-friendly platform for both donors and NGOs.", name: "Anita R." },
    { img: "https://randomuser.me/api/portraits/men/75.jpg", quote: "It really makes donating food effortless and meaningful.", name: "Sunil T." },
    { img: "https://randomuser.me/api/portraits/women/35.jpg", quote: "I am amazed at how quickly donations reach the communities.", name: "Radhika S." },
  ];

  const chunkSize = 3;
  const slides = [];
  for (let i = 0; i < testimonials.length; i += chunkSize) {
    slides.push(testimonials.slice(i, i + chunkSize));
  }

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">🌟 Testimonials</h1>

      {/* ✅ Manual Carousel (Auto-slide removed) */}
      <div
        id="testimonialCarousel"
        className="carousel slide carousel-fade"
      >
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              key={index}
            >
              <div className="row justify-content-center">
                {slide.map((t, idx) => (
                  <div
                    className="col-lg-4 col-md-6 col-12 text-center mb-4"
                    key={idx}
                  >
                    <img
                      src={t.img}
                      className="rounded-circle mb-3"
                      alt={t.name}
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                      }}
                    />
                    <p className="fst-italic">"{t.quote}"</p>
                    <h5 className="fw-bold">{t.name}</h5>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="prev"
          style={{ width: "5%" }}
        >
          <i
            className="bi bi-arrow-left-circle-fill"
            style={{ fontSize: "2.5rem" }}
          ></i>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="next"
          style={{ width: "5%" }}
        >
          <i
            className="bi bi-arrow-right-circle-fill"
            style={{ fontSize: "2.5rem" }}
          ></i>
        </button>
      </div>
    </div>
  );
}

export default Testimonials;