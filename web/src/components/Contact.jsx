import React from "react";

function Contact() {
  return (
    <section id="contact" style={styles.contactSection}>
      <div style={styles.container}>
        <h2 style={styles.title}>Get in Touch</h2>
        <p style={styles.description}>
          Have a project in mind? Send us a message and we will help you launch it.
        </p>
        <div style={styles.cardGroup}>
          <div style={styles.card}>
            <h3>Email Us</h3>
            <p>info@example.com</p>
          </div>
          <div style={styles.card}>
            <h3>Call Us</h3>
            <p>+1 (234) 567-890</p>
          </div>
          <div style={styles.card}>
            <h3>Visit</h3>
            <p>123 Main Street, City</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  contactSection: {
    backgroundColor: "#f5f8ff",
    padding: "60px 20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
  },
  title: {
    fontSize: "36px",
    marginBottom: "16px",
    color: "#1f2937",
  },
  description: {
    fontSize: "16px",
    color: "#4b5563",
    marginBottom: "40px",
    maxWidth: "650px",
    margin: "0 auto 40px",
  },
  cardGroup: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(220px, 1fr))",
    gap: "24px",
  },
  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
    textAlign: "left",
  },
};

export default Contact;
