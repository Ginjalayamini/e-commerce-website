import React from "react";

function Navbar({ user, onLogout }) {
  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.brandGroup}>
          <h1 style={styles.logo}>YourBrand</h1>
          <span style={styles.tagline}>E-Commerce made simple</span>
        </div>
        <ul style={styles.navList}>
          <li><a href="#home" style={styles.navLink}>Home</a></li>
          <li><a href="#about" style={styles.navLink}>About</a></li>
          <li><a href="#testimonials" style={styles.navLink}>Testimonials</a></li>
          <li><a href="#contact" style={styles.navLink}>Contact</a></li>
          {user ? (
            <li>
              <button onClick={onLogout} style={styles.logoutButton}>Logout</button>
            </li>
          ) : (
            <li><a href="#auth" style={styles.navLink}>Login</a></li>
          )}
        </ul>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "15px 0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingInline: "20px",
  },
  brandGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  logo: {
    color: "white",
    fontSize: "24px",
    margin: 0,
  },
  tagline: {
    color: "#d1d5db",
    fontSize: "12px",
    marginTop: "4px",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    gap: "24px",
    margin: 0,
    padding: 0,
    alignItems: "center",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    transition: "0.3s",
    cursor: "pointer",
  },
  logoutButton: {
    border: "1px solid white",
    background: "transparent",
    color: "white",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Navbar;
