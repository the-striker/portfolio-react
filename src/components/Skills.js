import React from "react";

const SKILLS = [
  "Java", "Spring Boot", "Go", "Python", "AWS (S3, Lambda, DynamoDB, EC2)", "MySQL / PostgreSQL",
  "MongoDB", "Apache Solr", "ReactJs", "Github Actions", "GraphQL"
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-list">
          {SKILLS.map((s, i) => (
            <div className="skill-pill" key={i}>{s}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
