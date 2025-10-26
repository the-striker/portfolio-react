import React from "react";

export default function Contact() {
  return (
    <section style={styles.section}>
      <h2>Contact</h2>
      <p>Email: umesh.godhwani@example.com</p>
      <p>LinkedIn: <a href="https://linkedin.com/in/umeshgodhwani">linkedin.com/in/umeshgodhwani</a></p>
      <p>GitHub: <a href="https://github.com/umeshgodhwani">github.com/umeshgodhwani</a></p>
    </section>
  );
}

const styles = {
  section: { padding: "60px 20px", backgroundColor: "#fff", textAlign: "center" },
};
