import { useState } from 'react';
import { socialLinks } from '../data/portfolioData';
import SocialIcon from './SocialIcon';
import '../styles/Contact.css';

export default function Contact() {
  const [form, setForm]         = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="Contact" className="contact-section">
      <div className="section-wrapper contact__inner">

        <div className="contact__info">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="contact__bio">
            Whether you have a project in mind, a freelance opportunity, or just
            want to say hi — my inbox is always open!
          </p>

          <div className="contact__details">
            {[
              { icon: '📧', label: 'Email',    value: 'abdaal@email.com' },
              { icon: '📍', label: 'Location', value: 'India' },
              { icon: '🎓', label: 'Degree',   value: 'MCA (Pursuing)' },
            ].map((item) => (
              <div key={item.label} className="contact__detail-row">
                <div className="contact__detail-icon">{item.icon}</div>
                <div>
                  <small>{item.label}</small>
                  <span>{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="contact__socials">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.url} className="social-btn" title={s.label}
                 target="_blank" rel="noreferrer">
                <SocialIcon type={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="card contact__form-card">
          {submitted ? (
            <div className="contact__success">
              <span>✅</span>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. I'll get back to you soon.</p>
            </div>
          ) : (
            <>
              <h3 className="contact__form-title">Send a Message</h3>
              <form onSubmit={handleSubmit} className="contact__form">
                <div className="contact__field">
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="contact__field">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell me about your project..." required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary contact__submit">
                  Send Message →
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </section>
  );
}