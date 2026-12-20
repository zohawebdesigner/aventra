import { Link } from 'react-router-dom';
import { touristVisas, workInEurope, immigration } from '../data/destinations';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <svg viewBox="0 0 40 36" fill="none" width="32" height="28">
                <path d="M20 0L40 36H32L20 14L8 36H0L20 0Z" fill="currentColor"/>
                <path d="M14 28L20 18L26 28H14Z" fill="var(--gold)" opacity="0.6"/>
              </svg>
              <span>
                <strong>AVENTRA</strong>
                <small>Consultancy & Services</small>
              </span>
            </Link>
            <p className="footer__desc">Expert visa, recruitment and immigration guidance from Doha.</p>
            <div className="footer__socials">
              <a href="#" aria-label="Instagram" className="footer__social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="footer__social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" aria-label="TikTok" className="footer__social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Tourist Visas</h4>
            {touristVisas.map(v => (
              <Link key={v.slug} to={`/visa-services/${v.slug}`}>{v.shortName}</Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Work in Europe</h4>
            {workInEurope.map(v => (
              <Link key={v.slug} to={`/work-in-europe/${v.slug}`}>
                {v.name.replace('Jobs in ', '').replace('Portugal D1 Work Visa', 'Portugal (D1)').replace('Malta Work Permit', 'Malta')}
              </Link>
            ))}
            <Link to="/apply" className="footer__highlight">Apply for a Job</Link>
          </div>

          <div className="footer__col">
            <h4>Immigration</h4>
            {immigration.map(v => (
              <Link key={v.slug} to={`/immigration/${v.slug}`}>
                {v.name.replace('Portugal ', '').replace(' Visa', '').replace(' Entrepreneur', ' D2').replace(' Digital Nomad', ' D8')}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <p className="footer__address">301, Building 71, Zone 26,<br/>Doha, Qatar</p>
            <a href="tel:+97431104888" className="footer__contact-link">+974 3110 4888</a>
            <a href="mailto:info@aventra.qa" className="footer__contact-link">info@aventra.qa</a>
            <p className="footer__hours">Sat-Thu, 9am-7pm</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 Aventra Consultancy & Services</p>
          <div className="footer__legal">
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>

        <p className="footer__disclaimer">
          Aventra is a private consultancy and is not a government body or embassy. Visa decisions are made by the issuing authority. Job salaries are as stated by employers and are not an offer of employment until a contract is signed.
        </p>
      </div>
    </footer>
  );
}
