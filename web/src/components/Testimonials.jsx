import React from "react";

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "John Doe",
      company: "Tech Corp",
      message: "Excellent service! They delivered beyond our expectations.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 2,
      name: "Jane Smith",
      company: "Design Studio",
      message: "Professional, creative, and very responsive team.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 3,
      name: "Mike Johnson",
      company: "StartUp Inc",
      message: "Great experience working with them. Highly recommended!",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section id="testimonials" style={styles.testimonialSection}>
      <div style={styles.container}>
        <h2 style={styles.title}>What Our Clients Say</h2>
        <div style={styles.testimonialGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} style={styles.testimonialCard}>
              <p style={styles.rating}>{testimonial.rating}</p>
              <p style={styles.message}>"{testimonial.message}"</p>
              <h4 style={styles.name}>{testimonial.name}</h4>
              <p style={styles.company}>{testimonial.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  testimonialSection: {
    backgroundColor: "white",
    padding: "60px 20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  title: {
    fontSize: "36px",
    textAlign: "center",
    marginBottom: "50px",
    color: "#333",
  },
  testimonialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
  },
  testimonialCard: {
    backgroundColor: "#f9f9f9",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    borderLeft: "4px solid #007bff",
  },
  rating: {
    fontSize: "20px",
    marginBottom: "15px",
  },
  message: {
    fontSize: "14px",
    color: "#666",
    lineHeight: "1.6",
    fontStyle: "italic",
    marginBottom: "15px",
  },
  name: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "5px",
  },
  company: {
    fontSize: "12px",
    color: "#999",
  },
};

export default Testimonials;
