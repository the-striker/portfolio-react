import React from "react";

export default function About() {
  return (
    <section style={styles.section}>
      <h2>About Me</h2>
      <p>
        I'm a backend developer passionate about Java, Spring Boot, and Cloud technologies.
        I love building scalable systems and solving real-world problems.
      </p>
    </section>
  );
}

const styles = {
  section: { padding: "60px 20px", backgroundColor: "#fff", textAlign: "center" },
};
