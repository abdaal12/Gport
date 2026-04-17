import { useState, useEffect, useRef } from 'react';
import { socialLinks } from '../data/portfolioData';
import SocialIcon from './SocialIcon';
import '../styles/Hero.css';

const ROLES = [
  'MERN Stack Developer',
  'MCA Student',
  'Full-Stack Builder',
  'React Enthusiast',
];

export default function Hero() {
  const [typed, setTyped] = useState('');
  const roleIndex = useRef(0);
  const charIndex  = useRef(0);
  const deleting   = useRef(false);

  useEffect(() => {
    let timer;
    const tick = () => {
      const cur = ROLES[roleIndex.current];
      if (!deleting.current) {
        setTyped(cur.slice(0, charIndex.current + 1));
        charIndex.current++;
        if (charIndex.current === cur.length) {
          deleting.current = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        setTyped(cur.slice(0, charIndex.current - 1));
        charIndex.current--;
        if (charIndex.current === 0) {
          deleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % ROLES.length;
        }
      }
      timer = setTimeout(tick, deleting.current ? 60 : 100);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="Home" className="hero">
      <div className="hero__glow hero__glow--blue" />
      <div className="hero__glow hero__glow--purple" />

      <div className="hero__content fade-up">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero__heading">
          Hi, I'm<br />
          <span className="hero__name">Abdaal ALi</span>
        </h1>

        <p className="hero__role">
          <span className="hero__typed">{typed}</span>
          <span className="hero__cursor">|</span>
        </p>

        <p className="hero__bio">
          Pursuing MCA with hands-on experience building production-grade web
          applications using the MERN stack. I craft fast, scalable, and
          user-friendly digital experiences.
        </p>

        <div className="hero__actions">
          <button className="btn-primary" onClick={() => scrollTo('Projects')}>
            View Projects
          </button>
          <button className="btn-outline" onClick={() => scrollTo('Contact')}>
            Let's Talk
          </button>
        </div>

        <div className="hero__socials">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.url} className="social-btn" title={s.label}
               target="_blank" rel="noreferrer">
              <SocialIcon type={s.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className="hero__avatar-wrap">
        <div className="hero__avatar">👨‍💻</div>
        <div className="hero__badge-card hero__badge-card--bottom">
          <span>⚡</span>
          <div>
            <small>Stack</small>
            <strong>MERN</strong>
          </div>
        </div>
        <div className="hero__badge-card hero__badge-card--top">
          <span>🎓</span>
          <div>
            <small>Degree</small>
            <strong>MCA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}