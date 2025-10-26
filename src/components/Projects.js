import React from "react";

export default function Projects() {
  const projects = [
    { name: "Cloud File Storage System", desc: "Built using Java Spring Boot and AWS S3" },
    { name: "Plagiarism Detector", desc: "Distributed system built with Apache Solr" },
    { name: "NewsPoint", desc: "News summarizer + fake news detector using Python + Java" },
  ];

  return (
    <section style={styles.section}>
      <h2>Projects</h2>
      {projects.map((p, i) => (
        <div key={i} style={styles.card}>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </section>
  );
}

const styles = {
  section: { padding: "60px 20px", backgroundColor: "#f8f8f8", textAlign: "center" },
  card: { margin: "15px auto", padding: "20px", border: "1px solid #ddd", width: "60%", borderRadius: "8px" },
};
