import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/profile';

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => setMenuOpen(false);
  const handleToggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header className="topbar">
      <a className="brand" href="#home">
        {profile.initials}
        <span>.</span>
      </a>

      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={handleCloseMenu}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="top-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
          aria-pressed={dark}
        >
          {dark ? 'Light' : 'Dark'} mode
        </button>
        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          onClick={handleToggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
