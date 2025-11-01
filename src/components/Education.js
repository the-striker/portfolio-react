import React from "react";

const EDUCATION = [
  {
    title: "National Institute of Technology Kurukshetra",
    subtitle: "Bachelor of Technology — Information Technology",
    period: "2017 - 2021",
    location: "Kurukshetra, India",
    extra: "CGPA: 8.1",
  },
  {
    title: "UPSC CSE Preparation",
    subtitle: "Independent study & research",
    period: "2021 - 2025",
    location: "India",
    extra: "Developing strong research, problem-solving, and writing skills",
  },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner">
        <h2 className="section-title">Education</h2>

        <div className="edu-grid">
          {EDUCATION.map((ed, i) => (
            <div className="edu-card" key={i}>
              <div className="edu-left">
                <h3 className="edu-title">{ed.title}</h3>
                <p className="edu-sub">{ed.subtitle}</p>
                {ed.extra && <p className="edu-extra">{ed.extra}</p>}
              </div>
              <div className="edu-right">
                <p className="edu-period">{ed.period}</p>
                <p className="edu-location">{ed.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
