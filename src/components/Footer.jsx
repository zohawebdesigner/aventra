import { Link } from 'react-router-dom';
import { touristVisas, workInEurope, immigration } from '../data/destinations';
import './Footer.css';

const Icon = ({ name }) => <span className="material-symbols-outlined" aria-hidden="true">{name}</span>;

export default function Footer() {
  return (
    <footer className="footer">
      <img
        className="footer__bg"
        src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=2400&q=80"
        alt=""
        loading="lazy"
      />
      <div className="footer__veil" />
      <div className="footer__lines" />

      <div className="footer__wrap container">
        <div className="footer__hero">
          <span className="footer__eyebrow">Begin your journey</span>
          <h2>Your future abroad, <em>beautifully planned.</em></h2>
          <div className="footer__hero-actions">
            <Link to="/contact-us" className="footer__btn footer__btn--gold">Book a free consultation <Icon name="arrow_forward" /></Link>
            <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="footer__btn footer__btn--ghost"><Icon name="chat" /> WhatsApp</a>
          </div>
        </div>

        <div className="footer__panel">
          <div className="footer__grid">
            <div className="footer__brand">
              <Link to="/" className="footer__logo">
                <img src="/images/logo-white.png" alt="Aventra Consultancy & Services" />
              </Link>
              <p className="footer__desc">Expert visa, recruitment and immigration guidance from Doha.</p>
              <div className="footer__socials">
                <a href="#" aria-label="Instagram" className="footer__social"><Icon name="photo_camera" /></a>
                <a href="#" aria-label="Facebook" className="footer__social"><Icon name="groups" /></a>
                <a href="#" aria-label="TikTok" className="footer__social"><Icon name="play_circle" /></a>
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
                  {v.name.replace('Portugal ', '').replace(' Visa', '').replace(' Entrepreneur', '').replace(' Digital Nomad', '')}
                </Link>
              ))}
            </div>

            <div className="footer__col footer__contact">
              <h4>Contact</h4>
              <p className="footer__row"><Icon name="location_on" /><span>301, Building 71, Zone 26,<br />Doha, Qatar</span></p>
              <a href="tel:+97431104888" className="footer__row"><Icon name="call" /><span>+974 3110 4888</span></a>
              <a href="mailto:info@aventra.qa" className="footer__row"><Icon name="mail" /><span>info@aventra.qa</span></a>
              <p className="footer__row"><Icon name="schedule" /><span>Sat-Thu, 9am-7pm</span></p>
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
      </div>
    </footer>
  );
}
