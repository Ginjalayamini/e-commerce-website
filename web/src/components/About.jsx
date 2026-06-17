import React from "react";

function About() {
  return (
    <section id="about" style={styles.aboutSection}>
      <div style={styles.container}>
        <h2 style={styles.title}>About Us</h2>
        <div style={styles.content}>
          <p style={styles.text}>
            We are a team of passionate developers and designers dedicated to creating 
            exceptional digital experiences. With years of expertise, we help businesses 
            transform their ideas into reality.
          </p>
          <div style={styles.features}>
            <div style={styles.feature}>
              <h3>🚀 Innovation</h3>
              <p>We embrace cutting-edge technologies</p>
            </div>
            <div style={styles.feature}>
              <h3>💼 Professionalism</h3>
              <p>Delivering quality results on time</p>
            </div>
            <div style={styles.feature}>
              <h3>🤝 Collaboration</h3>
              <p>Working closely with our clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  aboutSection: {
    backgroundColor: "#f5f5f5",
    padding: "60px 20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  title: {
    fontSize: "36px",
    textAlign: "center",
    marginBottom: "40px",
    color: "#333",
  },
  content: {
    textAlign: "center",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#666",
    marginBottom: "40px",
    maxWidth: "600px",
    margin: "0 auto 40px",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
  },
  feature: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};

export default About;
