import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getWhatsAppUrl, profile, socialLinks } from '../data/profile';

export default function Contact() {
  const whatsappLink = getWhatsAppUrl(profile.whatsapp.number);

  return (
    <section className="contact-section" id="contact">
      <div className="wrap contact-inner">
        <div className="section-kicker">09 / CONTACT</div>

        <h2>
          Have a problem
          <br />
          worth <em>building for?</em>
        </h2>

        <p>
          I'm always interested in connecting with people working on thoughtful
          software and AI applications.
        </p>

        <div className="contact-actions">
          <a className="button primary" href={`mailto:${profile.email}`}>
            <Mail size={17} aria-hidden="true" />
            Email me
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          {socialLinks.map((social) => (
            <a
              key={social.platform}
              className="button contact-outline"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.platform === 'github' ? (
                <Github size={17} aria-hidden="true" />
              ) : (
                <Linkedin size={17} aria-hidden="true" />
              )}
              {social.label}
            </a>
          ))}

          <a
            className="button contact-outline"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact me on WhatsApp"
          >
            <MessageCircle size={17} aria-hidden="true" />
            {profile.whatsapp.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
