import React, { useEffect, useState } from "react";
import orbitalLines from "../../assets/orbital-lines.jpg";
import "./Testimonial.css";

const testimonials = [
  {
    quote:
      "Odunade Tech gave me access to opportunities I didn’t think were possible without connections or experience.",
    name: "Adebayo",
    location: "Lagos, Nigeria"
  },
  {
    quote:
      "The platform feels trustworthy. Everything is clearly explained, and the support team is responsive.",
    name: "Fatima",
    location: "Abuja, Nigeria"
  },
  {
    quote:
      "I started with simple tasks and gradually built confidence. This platform genuinely supports growth.",
    name: "Chike",
    location: "Port Harcourt, Nigeria"
  }
];



const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials">
      <div className="testimonials-header">
        <h2>What Our Users Say</h2>
        <p>Real stories from people building their future with Odunade Tech.</p>
      </div>

      <div className="testimonials-layout">
        {/* LEFT: Carousel */}
        <div className="testimonial-left">
            <div className="testimonial-carousel">
            {testimonials.map((item, index) => (
                <div
                key={index}
                className={`testimonial-slide ${
                    index === activeIndex ? "active" : ""
                }`}
                >
                <blockquote>“{item.quote}”</blockquote>
                <div className="testimonial-author">
                    <strong>{item.name}</strong>
                    <span>{item.location}</span>
                </div>
                </div>
            ))}
            </div>

            {/* dots stay with the carousel */}
            <div className="testimonial-dots">
            {testimonials.map((_, index) => (
                <button
                key={index}
                className={index === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show testimonial ${index + 1}`}
                />
            ))}
            </div>
        </div>

        {/* RIGHT: Visual */}
        <div className="testimonial-visual visual-frame" aria-hidden="true">
            <img src={orbitalLines} alt="Orbital lines graphic" />
        </div>
      </div>

    </section>
  );
};

export default Testimonials;
