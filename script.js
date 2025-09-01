document.addEventListener("DOMContentLoaded", () => {
  const portfolio = {
    name: "Sakthi Priya",
    role: "Aspiring Web Developer | Designer | Programmer",
    about: "I’m Sakthi Priya, a passionate Computer Science student who loves creating modern websites and applications. I enjoy solving problems, learning new technologies, and building projects that make an impact.",
    skills: [
      { name: "HTML", level: "90%", class: "html" },
      { name: "CSS", level: "85%", class: "css" },
      { name: "JavaScript", level: "75%", class: "js" }
    ],
    projects: [
      { title: "Portfolio Website", desc: "A responsive personal portfolio website built using HTML, CSS, and JS." },
      { title: "Todo App", desc: "A simple to-do list app with task management features." },
      { title: "Calculator", desc: "A functional calculator made with JavaScript for practice." }
    ]
  };

  const navLinks = document.getElementById("nav-links");
  navLinks.innerHTML = `
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  `;

  const content = document.getElementById("content");
  content.innerHTML = `
    <section id="home">
      <h1>Hello, I'm <span class="highlight">${portfolio.name}</span></h1>
      <p>${portfolio.role}</p>
    </section>

    <section id="about" class="container">
      <h2>About Me</h2>
      <p>${portfolio.about}</p>
    </section>

    <section id="skills" class="container">
      <h2>Skills</h2>
      ${portfolio.skills.map(s => `
        <div class="skill-bar">
          <div class="skill-fill ${s.class}">${s.name} ${s.level}</div>
        </div>
      `).join("")}
    </section>

    <section id="projects" class="container">
      <h2>Projects</h2>
      <div class="projects">
        ${portfolio.projects.map(p => `
          <div class="project-card">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
          </div>
        `).join("")}
      </div>
    </section>

    <section id="contact" class="container">
      <h2>Contact Me</h2>
      <form id="contactForm">
        <input type="text" placeholder="Your Name" required>
        <input type="email" placeholder="Your Email" required>
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send</button>
      </form>
      <p id="msg"></p>
    </section>
  `;

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("msg").innerText = "✅ Thank you! Sakthi Priya will contact you soon.";
    e.target.reset();
  });
});