import React from "react";

const EXPERIENCES = [
  {
    title: "CDAC — Software Development Intern",
    period: "January 2020 - July 2020",
    location: " Noida, India",
    bullets: [
      "Designed and implemented a high-performance distributed search backend using Apache Solr and SolrCloud capable of indexing >1.2M documents with sub-second query latency.",
      "Built a scalable SolrCloud cluster with replication & sharding for high availability.",
      "Optimized Solr schema, analyzers, and query parsers improving retrieval precision and throughput.",
      " Developed a custom plagiarism detection engine leveraging n-gram chunking, fingerprinting, and advanced Solr query parsing to identify exact and near-duplicate content efficiently across millions of academic documents.",
      "Impact & Professional Contribution:Tool adopted in a SERB-funded national research project, contributing to academic/scientific search initiatives.",
      
    ],
  },
  {
    title: "Independent / Projects",
    period: "2020 - Present",
    location: " Remote",
    bullets: [
      "Built NewsPoint — news summarizer and fake-news detector (Python + Java).",
      "Cloud File Storage System — Spring Boot + S3 with secure, scalable design.",
      "Multiple small production utilities and back-end services.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <h2 className="section-title">Work Experience</h2>

        <div className="experience-wrap">
          <div className="timeline-line" />
          <div className="experience-cards">
            {EXPERIENCES.map((exp, i) => (
              <article className="exp-card" key={i}>
                <div className="exp-header">
                  <div className="exp-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-location">{exp.location}</span>
                  </div>
                  <h3 className="exp-title">{exp.title}</h3>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
