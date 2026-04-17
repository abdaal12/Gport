import { useEffect, useRef, useState } from 'react';
import { skills } from '../data/portfolioData';
import '../styles/Skills.css';

const MERN = [
  { name: 'MongoDB',    color: '#10b981', bg: 'rgba(16,185,129,0.1)',   border: 'rgba(16,185,129,0.25)' },
  { name: 'Express.js', color: '#e2e8f0', bg: 'rgba(226,232,240,0.05)', border: 'rgba(226,232,240,0.15)' },
  { name: 'React.js',   color: '#38bdf8', bg: 'rgba(56,189,248,0.1)',   border: 'rgba(56,189,248,0.25)' },
  { name: 'Node.js',    color: '#86efac', bg: 'rgba(134,239,172,0.1)',  border: 'rgba(134,239,172,0.25)' },
];

export default function Skills() {
  const ref       = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="Skills" className="skills-section" ref={ref}>
      <div className="section-wrapper">
        <p className="section-label">Tech Stack</p>
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">Technologies I use daily to build powerful web apps.</p>

        <div className="skills__grid">
          {skills.map((s, i) => (
            <div key={i} className="card skills__card">
              <div className="skills__card-header">
                <div className="skills__name-wrap">
                  <span className="skills__icon">{s.icon}</span>
                  <span className="skills__name">{s.name}</span>
                </div>
                <span className="skills__percent">{s.level}%</span>
              </div>
              <div className="skills__track">
                <div
                  className="skills__bar"
                  style={{ width: animate ? `${s.level}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="skills__mern">
          {MERN.map((m) => (
            <div
              key={m.name}
              className="skills__mern-badge"
              style={{ background: m.bg, border: `1.5px solid ${m.border}` }}
            >
              <span style={{ color: m.color }}>{m.name}</span>
              <small>Core Stack</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}