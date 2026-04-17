import '../styles/About.css';

const CARDS = [
  { icon: '🎓', title: 'Education',   desc: 'Pursuing Master of Computer Applications (MCA) with focus on modern web technologies and software engineering.' },
  { icon: '💻', title: 'Experience',  desc: 'Hands-on experience building full-stack apps with MongoDB, Express, React, and Node.js — the complete MERN stack.' },
  { icon: '🚀', title: 'Passion',     desc: 'I love solving real-world problems through clean code, scalable architecture, and pixel-perfect UIs.' },
  { icon: '📍', title: 'Location',    desc: 'Based in India. Open to remote opportunities, freelance projects, and internship roles in full-stack development.' },
];

export default function About() {
  return (
    <section id="About" className="about-section">
      <div className="section-wrapper">
        <p className="section-label">About Me</p>
        <h2 className="section-title">Who I Am</h2>
        <div className="about__grid">
          {CARDS.map((c, i) => (
            <div key={i} className="card about__card">
              <span className="about__icon">{c.icon}</span>
              <h3 className="about__card-title">{c.title}</h3>
              <p className="about__card-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}