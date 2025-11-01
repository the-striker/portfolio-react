import React from "react";

/*
  Header: hero with profile photo, name, location, short bio and action buttons.
  Buttons link via anchors (smooth scroll).
*/
const scrollToSection = (id) => {
  const section = document.querySelector(id);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
};
export default function Header() {
  return (
    <header className="hero">
      <div className="hero-inner container">
        <div className="hero-left">
          <h1 className="hero-name">Umesh Godhwani</h1>
          <p className="hero-sub">Bengaluru, Karnataka, India</p>

          <p className="hero-bio">
            Backend Developer with strong expertise in Java, Go, Spring Boot, and AWS, 
            combining deep DSA knowledge and competitive programming experience to develop efficient, 
            scalable, and high-performance backend systems.
          </p>

          <div className="hero-actions">
            <a className="btn btn" onClick={() => scrollToSection("#projects")}>Projects</a>
            <a className="btn" href="/Umesh_Godhwani_Resume.pdf" download>Download CV</a>
            <a className="btn" href="https://www.linkedin.com/in/umesh-godhwani-35a715172/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="https://leetcode.com/wanderingtilldeath" target="_blank" rel="noreferrer">LeetCode</a>
            <a className="btn" href="https://github.com/wanderingtilldeath" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="hero-right">
          <img src="/profile.jpg" alt="Umesh Godhwani" className="profile-photo" />
        </div>
      </div>
    </header>
  );
}
