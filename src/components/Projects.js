import { projects } from '../data/portfolioData';
import SocialIcon from './SocialIcon';
import '../styles/Projects.css';

export default function Projects() {
  return (
    <section id="Projects" className="projects-section">
      <div className="section-wrapper">
        <p className="section-label">My Work</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Full-stack MERN projects that showcase my development skills.</p>

        <div className="projects__grid">
          {projects.map((p) => (
            <div key={p.id} className="card projects__card">
              <div className="projects__img-wrap">
                <img src={p.image} alt={p.title} className="projects__img" />
                <div className="projects__img-overlay" />
              </div>
              <div className="projects__body">
                <h3 className="projects__title">{p.title}</h3>
                <p className="projects__desc">{p.description}</p>
                <div className="projects__tags">
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="projects__actions">
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-outline projects__btn">
                    <SocialIcon type="github" size={14} /> Code
                  </a>
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary projects__btn">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15,3 21,3 21,9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}