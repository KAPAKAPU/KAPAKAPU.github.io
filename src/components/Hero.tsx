import { ArrowUpRight, BrainCircuit, Code2, Github, Layers3, Linkedin } from 'lucide-react';
import { profile, socialLinks, tickerItems } from '../data/profile';

export default function Hero() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" aria-hidden="true" /> {profile.eyebrow}
          </div>
          <h1>
            Building useful software.
            <br />
            <em>Exploring intelligent</em>
            <br />
            systems.
          </h1>
          <p className="hero-sub">
            I'm <strong>{profile.name}</strong>, a software developer working across full-stack
            applications and AI-driven solutions. I enjoy turning complex ideas into practical
            products.
          </p>
          <div className="hero-buttons">
            <a className="button primary" href="#projects">
              Explore my work <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="social-row">
            {socialLinks.map((social) => (
              <a key={social.platform} href={social.href} target="_blank" rel="noreferrer">
                {social.platform === 'github' ? (
                  <Github size={17} aria-hidden="true" />
                ) : (
                  <Linkedin size={17} aria-hidden="true" />
                )}{' '}
                {social.label}
              </a>
            ))}
            <span className="location">Based in {profile.location}</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="core-card">
            <div className="core-top">
              <span>PERSONAL PROFILE</span>
              <span className="tiny-dot" aria-hidden="true" />
            </div>
            <div className="monogram">
              {profile.initials}
              <span>.</span>
            </div>
            <div className="core-name">{profile.name}</div>
            <div className="core-role">{profile.role}</div>
            <div className="core-divider" />
            <div className="core-tags">
              {profile.coreTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="float-chip chip-ai">
            <BrainCircuit size={16} aria-hidden="true" /> Generative AI
          </div>
          <div className="float-chip chip-code">
            <Code2 size={16} aria-hidden="true" /> Full Stack
          </div>
          <div className="float-chip chip-api">
            <Layers3 size={16} aria-hidden="true" /> APIs &amp; Systems
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Core technologies">
        <div className="ticker-inner">
          {tickerItems.map((item) => (
            <span key={item}>
              {item} <b aria-hidden="true">✳</b>{' '}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
