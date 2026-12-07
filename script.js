<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Name | Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- Font Awesome provides the icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <!-- Devicon provides the technology logos -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="header">
    <a href="#home" class="logo"><span>PORTFOLIO</span></a>
    <nav class="nav" id="nav">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
    <div class="header-buttons">
      <button class="icon-btn" id="themeBtn" aria-label="Change theme"><i class="fa-solid fa-sun"></i></button>
      <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-text reveal">
        <p class="greeting">Hello, I'm</p>
        <h1>taimoor ali</h1>
        <h2>I am a <span id="typing">Web Developer</span><span class="cursor">|</span></h2>
        <p>I build clean, fast and responsive websites. Write a short introduction about yourself here.</p>
        <div class="buttons">
          <a href="#contact" class="btn">Hire Me</a>
          <a href="#about" class="btn btn-outline">About Me</a>
        </div>
        <div class="socials">
          <!-- Replace YOUR-USERNAME with your real usernames -->
          <a href="https://github.com/taimoorali-562" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/taimouralii/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>

      <div class="hero-image reveal">
        <!-- Put your photo in the same folder and name it profile.jpg -->
        <img src="linkedin.jpeg" alt="main photo">
      </div>
    </section>

    <section class="section" id="about">
      <h3 class="title reveal">About <span>Me</span></h3>
      <p class="about-text reveal">
        I'm a Computer Science graduate and passionate Full-Stack Web Developer.
I specialize in building modern, responsive, and user-friendly websites.
Skilled in frontend and backend development using modern web technologies.
Experienced in creating interactive interfaces and functional web applications.
A creative thinker with strong problem-solving and analytical skills.
Passionate about learning new technologies and continuously improving my skills.
Dedicated to turning innovative ideas into efficient and meaningful digital solutions.

      </p>
      <div class="cards">
        <article class="card reveal">
          <i class="fa-solid fa-code"></i>
          <h4>Frontend</h4>
          <p>HTML, CSS and JavaScript</p>
        </article>
        <article class="card reveal">
          <i class="fa-solid fa-mobile-screen"></i>
          <h4>Responsive Design</h4>
          <p>Websites that work on every screen</p>
        </article>
        <article class="card reveal">
          <i class="fa-brands fa-git-alt"></i>
          <h4>Tools</h4>
          <p>Git, GitHub and VS Code</p>
        </article>
      </div>
    </section>

    <section class="section" id="skills">
      <h3 class="title reveal">My <span>Skills</span></h3>
      <ul class="skills">
        <li class="skill reveal">
          <i class="devicon-html5-plain colored" aria-hidden="true"></i>
          <span>HTML5</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-css3-plain colored" aria-hidden="true"></i>
          <span>CSS3</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-javascript-plain colored" aria-hidden="true"></i>
          <span>JavaScript</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-react-original colored" aria-hidden="true"></i>
          <span>React</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-nodejs-plain colored" aria-hidden="true"></i>
          <span>Node.js</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-express-original" aria-hidden="true"></i>
          <span>Express</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-mongodb-plain colored" aria-hidden="true"></i>
          <span>MongoDB</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-git-plain colored" aria-hidden="true"></i>
          <span>Git</span>
        </li>
        <li class="skill reveal">
          <i class="devicon-github-original" aria-hidden="true"></i>
          <span>GitHub</span>
        </li>
      </ul>
    </section>

    <section class="section" id="contact">
      <h3 class="title reveal">Contact <span>Me</span></h3>
      <form class="form reveal" id="contactForm">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" placeholder="Your name" required>
        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="you@example.com" required>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5" placeholder="Write your message..." required></textarea>
        <button type="submit" class="btn">Send Message</button>
        <p id="status" role="status"></p>
      </form>
    </section>
  </main>

  <footer class="footer">
    <div class="footer-grid">
      <div>
        <a href="#home" class="logo">taimoor ali<span></span></a>
        <p>Building simple and beautiful websites.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
      <div>
        <h4>Follow Me</h4>
        <div class="socials">
          <a href="https://github.com/taimoorali-562" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/taimouralii/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>
    </div>
    <p class="copyright">&copy; <span id="year"></span> taimoor. All rights reserved.</p>
  </footer>

  <script src="script.js"></script>
</body></html>
