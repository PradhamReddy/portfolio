import React from 'react';
import { motion } from 'framer-motion';
import profile from '../assets/profile.jpg';

const skills = ['React', 'JavaScript', 'HTML', 'CSS', 'Python', 'C', 'GitHub', 'Problem Solving'];
const interests = [
  'Frontend development and responsive web design',
  'Software engineering and clean UI systems',
  'AI and machine learning applications',
  'Building practical student-focused tools'
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay }
  })
};

function Home() {
  return (
    <div className="page-container">
      <section className="hero-section">
        <motion.div
          className="hero-copy glass-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
        >
          <span className="eyebrow">Portfolio / Developer Profile</span>
          <h1>Hi, I’m Jorepally Pradham Reddy.</h1>
          <p className="hero-text">
            I build practical software experiences with a strong focus on usability, clarity,
            and clean implementation. I enjoy turning ideas into polished products that solve
            real problems and feel intuitive to use.
          </p>

          <div className="hero-actions">
            <a href="#/projects" className="primary-btn">Explore Projects</a>
            <a
              href="/Jorepally_Pradham_Reddy_Resume.pdf"
              className="secondary-btn"
              download
            >
              Download Resume
            </a>
          </div>

          <div className="contact-strip">
            <span>📞 9553511157</span>
            <span>✉ pradham16@gmail.com</span>
            <span>🎓 se23uari055@mahindrauniversity.edu.in</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual glass-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.15}
        >
          <div className="profile-frame">
            <div className="profile-glow"></div>
            <img
              src={profile}
              alt="Jorepally Pradham Reddy profile avatar"
              className="profile-pic"
            />
          </div>

          <div className="mini-panel github-panel">
            <p className="mini-label">GitHub</p>
            <a href="https://github.com/PradhamReddy" target="_blank" rel="noreferrer">
              github.com/PradhamReddy
            </a>
          </div>

          <div className="mini-stats">
            <div>
              <strong>7+</strong>
              <span>Repos</span>
            </div>
            <div>
              <strong>4</strong>
              <span>Pinned</span>
            </div>
            <div>
              <strong>2026</strong>
              <span>Portfolio</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="feature-grid">
        <motion.article
          className="glass-card info-card about-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.05}
        >
          <h2>About Me</h2>
          <p>
            I’m a student developer at Mahindra University who enjoys building practical
            applications that solve real-world problems. I’ve worked across frontend and backend
            technologies, creating projects like a resume builder, job profile matcher, and task
            manager—each focused on usability and real impact.
          </p>
          <p>
            I’m particularly interested in writing clean, maintainable code and designing
            interfaces that feel intuitive to users. Beyond just learning technologies, I focus
            on applying them to meaningful problems and continuously improving how my applications
            perform and scale.
          </p>
        </motion.article>

        <motion.article
          className="glass-card info-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.1}
        >
          <h2>Research Interests</h2>
          <ul className="clean-list">
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.article>

        <motion.article
          className="glass-card info-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.15}
        >
          <h2>Personal Details</h2>
          <div className="detail-list">
            <p><strong>Name:</strong> Jorepally Pradham Reddy</p>
            <p><strong>Phone:</strong> 9553511157</p>
            <p><strong>Personal Email:</strong> pradham16@gmail.com</p>
            <p><strong>College Email:</strong> se23uari055@mahindrauniversity.edu.in</p>
            <p>
              <strong>GitHub:</strong>{' '}
              <a href="https://github.com/PradhamReddy" target="_blank" rel="noreferrer">
                PradhamReddy
              </a>
            </p>
          </div>
        </motion.article>

        <motion.article
          className="glass-card info-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
        >
          <h2>Skills</h2>
          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </motion.article>
      </section>
    </div>
  );
}

export default Home;
