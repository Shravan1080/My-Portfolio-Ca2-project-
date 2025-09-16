import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">My Portfolio</h1>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h2>Hi, I'm Lokesh 👋</h2>
        <p>A passionate BCA student and aspiring Full Stack Developer 🚀</p>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I’m currently studying BCA and focusing on Full Stack Web Development.
          I love coding in Java, Python, SQL, and building cool projects.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-card">
          <h3>Recipe Suggestion App</h3>
          <p>A simple app that suggests recipes based on ingredients.</p>
        </div>
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>This personal website built with React and CSS.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>Email: lokesh.vedpathak36@gmail.com</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Lokesh Vedpathak | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
