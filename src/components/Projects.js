import React from "react";

const PROJECTS = [
  {
    name: "NewsPoint",
    desc: "AI-powered news summarizer + fake-news detector. Centralizes news aggregation and summarization.",
    link: "https://github.com/the-striker/NewsPoint",
  },
  {
    name: "API Gateway Project",
    desc: "Built an API Gateway for routing and securing services (Java + Spring + NGINX + OAuth ideas).",
    link: "https://github.com/the-striker/api-gateway-project",
  },
  {
    name: "AWS Image Pipeline",
    desc: "Serverless image processing pipeline: S3 upload → Lambda resize → optimized storage.",
    link: "https://github.com/the-striker/aws-image-pipeline",
  },
  {
    name: "Chatbot",
    desc: "Interactive chatbot using React + GraphQL for messaging simulations and simple dialogs.",
    link: "https://github.com/the-striker/ChatBot",
  },
  {
    name: "Spring Boot/EarlyDemos",
    desc: "Spring Boot projects for exploring REST, persistence, and security basics.",
    link: "https://github.com/the-striker/SpringBoot-EarlyDays",
  },
  {
    name: "Striver2ZinJava",
    desc: "Experimental Java project with algorithm practice and micro-services ideas.",
    link: "https://github.com/the-striker/StriverA2ZinJava",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div className="project-card" key={i}>
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-actions">
                <a className="btn small" href={p.link} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
