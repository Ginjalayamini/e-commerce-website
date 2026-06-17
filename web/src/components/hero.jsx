import React from "react";

function Hero() {
  return (
    <section id="home" style={styles.heroSection}>
      <div style={styles.heroContent}>
        <h2 style={styles.heroTitle}>Welcome to Our Platform</h2>
        <p style={styles.heroSubtitle}>
          Build amazing experiences with cutting-edge technology
        </p>
        <div style={styles.buttonGroup}>
          <button style={{ ...styles.button, ...styles.primaryBtn }}>
            Get Started
          </button>
          <button style={{ ...styles.button, ...styles.secondaryBtn }}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

const styles = {
  heroSection: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "120px 20px",
    textAlign: "center",
    backgroundImage: "linear-gradient(135deg, #007bff 0%, #0056cc 100%)",
    minHeight: "500px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    maxWidth: "800px",
  },
  heroTitle: {
    fontSize: "48px",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  heroSubtitle: {
    fontSize: "20px",
    marginBottom: "40px",
    opacity: "0.9",
  },
  buttonGroup: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  button: {
    padding: "12px 30px",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "0.3s",
    fontWeight: "bold",
  },
  primaryBtn: {
    backgroundColor: "white",
    color: "#007bff",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    color: "white",
    border: "2px solid white",
  },
};

export default Hero;
