import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { touristVisas, workInEurope, immigration } from '../data/destinations';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [location]);

  const megaMenus = {
    'Tourist Visas': {
      link: '/visa-services',
      items: touristVisas.map(v => ({
        to: `/visa-services/${v.slug}`,
        flag: v.flag,
        name: v.shortName,
      })),
      footer: { text: 'All tourist visas', to: '/visa-services' },
    },
    'Work in Europe': {
      link: '/work-in-europe',
      items: workInEurope.map(v => ({
        to: `/work-in-europe/${v.slug}`,
        flag: v.flag,
        name: v.name.replace('Jobs in ', '').replace('Portugal D1 Work Visa', 'Portugal (D1)').replace('Malta Work Permit', 'Malta'),
      })),
      footer: { text: 'See all jobs in Europe', to: '/work-in-europe' },
      footerAction: { text: 'Apply now', to: '/apply' },
    },
    'Immigration': {
      link: '/immigration',
      items: immigration.map(v => ({
        to: `/immigration/${v.slug}`,
        flag: v.flag,
        name: v.name.replace('Portugal ', '').replace(' Visa', '').replace(' Entrepreneur', ' D2').replace(' Digital Nomad', ' D8'),
      })),
      footer: { text: 'Compare programs', to: '/immigration' },
    },
  };

  return (
    <header ref={headerRef} className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">
            <svg viewBox="0 0 40 36" fill="none">
              <path d="M20 0L40 36H32L20 14L8 36H0L20 0Z" fill="currentColor"/>
              <path d="M14 28L20 18L26 28H14Z" fill="var(--gold)" opacity="0.6"/>
            </svg>
          </span>
          <span className="header__logo-text">
            <strong>AVENTRA</strong>
            <small>Consultancy & Services</small>
          </span>
        </Link>

        <nav className={`header__nav ${mobileOpen ? 'header__nav--open' : ''}`}>
          <Link to="/" className="header__link">Home</Link>
          {Object.entries(megaMenus).map(([label, menu]) => (
            <div
              key={label}
              className={`header__dropdown ${activeMenu === label ? 'active' : ''}`}
              onMouseEnter={() => setActiveMenu(label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <Link to={menu.link} className="header__link">
                {label}
                <svg width="10" height="6" viewBox="0 0 10 6"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
              </Link>
              <div className="header__mega">
                <div className="header__mega-grid">
                  {menu.items.map(item => (
                    <Link key={item.to} to={item.to} className="header__mega-item">
                      <span className="header__mega-flag">{item.flag}</span>
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
                <div className="header__mega-footer">
                  <Link to={menu.footer.to}>{menu.footer.text} &rarr;</Link>
                  {menu.footerAction && (
                    <Link to={menu.footerAction.to} className="btn btn--gold btn--sm">{menu.footerAction.text}</Link>
                  )}
                </div>
              </div>
            </div>
          ))}
          <Link to="/about" className="header__link">About</Link>
          <Link to="/blog" className="header__link">Blog</Link>
          <Link to="/contact-us" className="header__link">Contact</Link>
        </nav>

        <div className="header__actions">
          <a href="tel:+97431104888" className="header__phone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </a>
          <Link to="/contact-us" className="btn btn--gold btn--sm header__cta">Book a Free Consultation</Link>
          <button className={`header__burger ${mobileOpen ? 'active' : ''}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
