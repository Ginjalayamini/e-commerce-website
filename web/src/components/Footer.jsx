import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerContent}>
          <div style={styles.column}>
            <h4>About</h4>
            <ul style={styles.list}>
              <li><a href="#" style={styles.link}>Company</a></li>
              <li><a href="#" style={styles.link}>Team</a></li>
              <li><a href="#" style={styles.link}>Careers</a></li>
            </ul>
          </div>
          <div style={styles.column}>
            <h4>Services</h4>
            <ul style={styles.list}>
              <li><a href="#" style={styles.link}>Web Development</a></li>
              <li><a href="#" style={styles.link}>Design</a></li>
              <li><a href="#" style={styles.link}>Consulting</a></li>
            </ul>
          </div>
          <div style={styles.column}>
            <h4>Contact</h4>
            <ul style={styles.list}>
              <li><a href="mailto:info@example.com" style={styles.link}>info@example.com</a></li>
              <li><a href="tel:+1234567890" style={styles.link}>+1 (234) 567-890</a></li>
              <li><a href="#" style={styles.link}>Location</a></li>
            </ul>
          </div>
          <div style={styles.column}>
            <h4>Follow Us</h4>
            <ul style={styles.list}>
              <li><a href="#" style={styles.link}>Facebook</a></li>
              <li><a href="#" style={styles.link}>Twitter</a></li>
              <li><a href="#" style={styles.link}>LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div style={styles.divider}></div>
        <div style={styles.bottom}>
          <p>&copy; 2024 YourBrand. All rights reserved.</p>
          <p>
            <a href="#" style={styles.link}>Privacy Policy</a> | 
            <a href="#" style={styles.link}> Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "white",
    padding: "50px 20px 30px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  footerContent: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "40px",
    marginBottom: "30px",
  },
  column: {
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    color: "#aaa",
    textDecoration: "none",
    transition: "0.3s",
  },
  divider: {
    borderTop: "1px solid #444",
    margin: "30px 0",
  },
  bottom: {
    textAlign: "center",
    color: "#aaa",
    fontSize: "14px",
  },
};

export default Footer;
