import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap contact-foot">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Designed &amp; built with React</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
