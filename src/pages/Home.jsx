import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { touristVisas, workInEurope, immigration, allDestinations } from '../data/destinations';
import { testimonials } from '../data/testimonials';
import Accordion from '../components/Accordion';
import ConsultationForm from '../components/ConsultationForm';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const heroSlides = [
  {
    label: 'Visit',
    h1: 'Your Next Journey Starts in Doha',
    sub: 'Tourist visas for the UAE, Schengen, UK, USA, Turkiye, Pakistan and Qatar, prepared with you step by step.',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80',
    btn1: { text: 'Book a Free Consultation', to: '/contact-us' },
    btn2: { text: 'Explore Tourist Visas', to: '/visa-services' },
  },
  {
    label: 'Work',
    h1: 'Work in Europe With a Real Contract',
    sub: 'Verified job openings in Croatia, Bosnia & Herzegovina, Montenegro, Moldova, Portugal and Malta.',
    img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1600&q=80',
    btn1: { text: 'See Jobs in Europe', to: '/work-in-europe' },
    btn2: { text: 'Apply Now', to: '/apply' },
  },
  {
    label: 'Live',
    h1: 'Build Your Future in Europe',
    sub: "Residency through Portugal's D1, D2 and D8 visas, and programs in Croatia and Montenegro.",
    img: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1600&q=80',
    btn1: { text: 'Explore Immigration', to: '/immigration' },
    btn2: { text: 'Book a Free Consultation', to: '/contact-us' },
  },
];

const steps = [
  { num: '01', title: 'Tell us your goal', desc: 'Fill in the short form or message us on WhatsApp.', icon: '📋' },
  { num: '02', title: 'Get a free consultation', desc: 'A consultant calls you, checks your eligibility and explains costs and timelines.', icon: '📞' },
  { num: '03', title: 'Prepare and apply', desc: 'We prepare your documents and submit your application with you.', icon: '📄' },
  { num: '04', title: 'Travel with confidence', desc: 'We keep you updated until your visa, permit or contract is in your hands.', icon: '✈️' },
];

const whyBullets = [
  { title: 'End-to-end assistance', desc: 'From first call to boarding pass.' },
  { title: 'Fast response', desc: 'Replies on WhatsApp within one working day.' },
  { title: 'Transparent process', desc: 'Fees, documents and timelines explained before you pay.' },
  { title: 'Personalised support', desc: 'One consultant follows your file.' },
  { title: 'Multi-country expertise', desc: 'Visas, jobs and residency across 13 destinations.' },
  { title: 'Documentation help', desc: 'We check every page before it is submitted.' },
];

const tabs = [
  { label: 'Visit', title: 'Tourist Visas', desc: 'Planning a holiday, a family visit or a business trip? We check your eligibility, prepare your file and book your appointment, so your application goes in complete.', link: '/visa-services', linkText: 'Tourist Visas' },
  { label: 'Work', title: 'Work in Europe', desc: 'We match skilled and experienced workers with employers in Europe. Every role comes with a stated salary and a contract before you travel.', link: '/work-in-europe', linkText: 'Work in Europe' },
  { label: 'Live', title: 'Immigration', desc: "Want to move with your family? We guide you through Portugal's D2 and D8 visas and residency in Croatia and Montenegro, from the first document to your residence card.", link: '/immigration', linkText: 'Immigration' },
];

const faqItems = [
  { q: 'Is the consultation really free?', a: 'Yes. The first call is free and there is no obligation.' },
  { q: 'Can you guarantee my visa?', a: 'No one can guarantee a visa; the embassy or immigration office decides. We make sure your application is complete and correct, which gives it the best chance.' },
  { q: 'Do I need to be in Qatar to apply?', a: 'No. We work with clients in Qatar, the GCC and Pakistan. Some jobs have location rules, shown on each country page.' },
  { q: 'How do I pay?', a: 'Payment methods and stages are confirmed during your consultation. You always receive a receipt from Aventra Consultancy & Services.' },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-up').forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      gsap.utils.toArray('.split-heading').forEach(heading => {
        const text = heading.textContent;
        heading.innerHTML = '';
        text.split(' ').forEach((word, wi, arr) => {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'word';
          for (const ch of word) {
            const c = document.createElement('span');
            c.className = 'char';
            c.textContent = ch;
            wordSpan.appendChild(c);
          }
          heading.appendChild(wordSpan);
          if (wi < arr.length - 1) {
            const sp = document.createElement('span');
            sp.innerHTML = '&nbsp;';
            sp.style.display = 'inline-block';
            heading.appendChild(sp);
          }
        });
        gsap.fromTo(heading.querySelectorAll('.char'),
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.025,
            scrollTrigger: { trigger: heading, start: 'top 85%' },
          }
        );
      });

      gsap.utils.toArray('.stagger-cards').forEach(container => {
        const cards = container.querySelectorAll('.card, .dest-tile');
        gsap.fromTo(cards, { y: 60, opacity: 0, scale: 0.96 }, {
          y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: container, start: 'top 82%' },
        });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const current = heroSlides[slide];

  return (
    <div ref={pageRef} className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__slides">
          {heroSlides.map((s, i) => (
            <div key={i} className={`hero__slide ${i === slide ? 'active' : ''}`}>
              <img src={s.img} alt="" />
            </div>
          ))}
        </div>
        <div className="hero__overlay" />
        <div className="hero__content container">
          <span className="label fade-up">{current.label}</span>
          <h1 className="hero__title">{current.h1}</h1>
          <p className="hero__sub">{current.sub}</p>
          <div className="hero__actions">
            <Link to={current.btn1.to} className="btn btn--gold">{current.btn1.text} <span className="arrow">&rarr;</span></Link>
            <Link to={current.btn2.to} className="btn btn--white">{current.btn2.text}</Link>
          </div>
          <div className="hero__dots">
            {heroSlides.map((_, i) => (
              <button key={i} className={`hero__dot ${i === slide ? 'active' : ''}`} onClick={() => setSlide(i)} />
            ))}
          </div>
        </div>
        <div className="hero__form-wrapper">
          <div className="hero__form-inner">
            <h3>Start Your Application Now</h3>
            <div className="hero__form-fields">
              <input type="text" placeholder="Full Name" />
              <input type="tel" placeholder="WhatsApp Number" />
              <select><option>Service type...</option><option>Tourist Visa</option><option>Work in Europe</option><option>Immigration</option></select>
              <select><option>Destination...</option><option>UAE</option><option>Qatar</option><option>Schengen</option><option>UK</option><option>USA</option><option>Croatia</option><option>Portugal</option></select>
              <button className="btn btn--gold" style={{ width: '100%', justifyContent: 'center' }}>Start Your Application Now <span className="arrow">&rarr;</span></button>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-strip__grid fade-up">
            <div className="trust-strip__item">
              <span className="trust-strip__icon">📍</span>
              <span>Office in Doha, Qatar</span>
            </div>
            <div className="trust-strip__item">
              <span className="trust-strip__icon">🌍</span>
              <span>7 tourist visa destinations</span>
            </div>
            <div className="trust-strip__item">
              <span className="trust-strip__icon">💼</span>
              <span>295 job openings in Europe</span>
            </div>
            <div className="trust-strip__item">
              <span className="trust-strip__icon">💬</span>
              <span>Support on WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES TABS */}
      <section className="section services-tabs">
        <div className="container">
          <span className="label fade-up">Our Services</span>
          <h2 className="split-heading">One Team for Every Step Abroad</h2>
          <div className="services-tabs__nav fade-up">
            {tabs.map((tab, i) => (
              <button key={i} className={`services-tabs__btn ${i === activeTab ? 'active' : ''}`} onClick={() => setActiveTab(i)}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="services-tabs__content fade-up">
            <div className="services-tabs__text">
              <h3>{tabs[activeTab].title}</h3>
              <p>{tabs[activeTab].desc}</p>
              <Link to={tabs[activeTab].link} className="btn btn--primary">
                {tabs[activeTab].linkText} <span className="arrow">&rarr;</span>
              </Link>
            </div>
            <div className="services-tabs__image">
              <img
                src={activeTab === 0 ? 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80' :
                     activeTab === 1 ? 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80' :
                     'https://images.unsplash.com/photo-1534126511673-b6899657816a?w=800&q=80'}
                alt={tabs[activeTab].title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section section--cream destinations">
        <div className="container">
          <span className="label fade-up">Explore</span>
          <h2 className="split-heading">Where Do You Want to Go?</h2>
          <div className="destinations__grid stagger-cards">
            {[
              ...touristVisas.map(d => ({ ...d, cat: 'Tourist', to: `/visa-services/${d.slug}` })),
              { slug: 'croatia-combo', shortName: 'Croatia', flag: '🇭🇷', cat: 'Jobs & Residency', to: '/work-in-europe/croatia', image: 'https://images.unsplash.com/photo-1555990538-1e6c0e0f28c5?w=600&q=80' },
              { slug: 'bosnia-combo', shortName: 'Bosnia', flag: '🇧🇦', cat: 'Jobs', to: '/work-in-europe/bosnia-and-herzegovina', image: 'https://images.unsplash.com/photo-1590080875852-ba44e4bae0b3?w=600&q=80' },
              { slug: 'montenegro-combo', shortName: 'Montenegro', flag: '🇲🇪', cat: 'Jobs & Residency', to: '/work-in-europe/montenegro', image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80' },
              { slug: 'moldova-combo', shortName: 'Moldova', flag: '🇲🇩', cat: 'Jobs', to: '/work-in-europe/moldova', image: 'https://images.unsplash.com/photo-1575286368486-a965fb81669e?w=600&q=80' },
              { slug: 'portugal-combo', shortName: 'Portugal', flag: '🇵🇹', cat: 'Work & Residency', to: '/immigration/portugal-d2-visa', image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80' },
              { slug: 'malta-combo', shortName: 'Malta', flag: '🇲🇹', cat: 'Work Permit', to: '/work-in-europe/malta-work-permit', image: 'https://images.unsplash.com/photo-1569949237615-e1f742dc67a8?w=600&q=80' },
            ].map(d => (
              <Link key={d.slug} to={d.to} className="dest-tile">
                <img src={d.image} alt={d.shortName} className="dest-tile__img" />
                <div className="dest-tile__overlay">
                  <span className="dest-tile__flag">{d.flag}</span>
                  <span className="dest-tile__name">{d.shortName}</span>
                  <span className="dest-tile__cat">{d.cat}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTUGAL HIGHLIGHT */}
      <section className="section portugal-band">
        <div className="container">
          <div className="portugal-band__inner fade-up">
            <div className="portugal-band__text">
              <span className="label">New at Aventra</span>
              <h2 className="split-heading">Three Ways to Live in Portugal</h2>
              <p>Portugal offers a 2-year residence permit and a path to permanent residence. Choose the route that fits you.</p>
              <div className="portugal-band__cards">
                <div className="card">
                  <div className="card__body">
                    <h4>D1 Work Visa</h4>
                    <p>For workers with a job offer. Basic salary, free accommodation and free transport.</p>
                    <Link to="/work-in-europe/portugal-d1-work-visa" className="btn btn--outline btn--sm">Learn more <span className="arrow">&rarr;</span></Link>
                  </div>
                </div>
                <div className="card">
                  <div className="card__body">
                    <h4>D2 Entrepreneur Visa</h4>
                    <p>For business owners and freelancers who want to set up in Portugal, with family included.</p>
                    <Link to="/immigration/portugal-d2-visa" className="btn btn--outline btn--sm">Learn more <span className="arrow">&rarr;</span></Link>
                  </div>
                </div>
                <div className="card">
                  <div className="card__body">
                    <h4>D8 Digital Nomad Visa</h4>
                    <p>For remote workers earning €3,680+ a month from outside Portugal.</p>
                    <Link to="/immigration/portugal-d8-digital-nomad-visa" className="btn btn--outline btn--sm">Learn more <span className="arrow">&rarr;</span></Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="portugal-band__image">
              <img src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80" alt="Portugal" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY AVENTRA */}
      <section className="section section--dark why-section">
        <div className="container">
          <span className="label fade-up">About Aventra</span>
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>More Than a Visa. A Journey You Can Navigate With Confidence.</h2>
          <div className="why-section__grid stagger-cards">
            {whyBullets.map((b, i) => (
              <div key={i} className="card card--dark why-card">
                <div className="card__body">
                  <div className="why-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                  </div>
                  <h4>{b.title}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.6)' }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-works">
        <div className="container">
          <span className="label fade-up">How It Works</span>
          <h2 className="split-heading">From Your First Question to Your Final Destination</h2>
          <p className="fade-up" style={{ maxWidth: '600px', marginBottom: '60px' }}>A simple, four-step visa journey from enquiry to approval.</p>
          <div className="how-works__grid stagger-cards">
            {steps.map((s, i) => (
              <div key={i} className="card how-card">
                <div className="card__body">
                  <div className="how-card__num">{s.num}</div>
                  <div className="how-card__icon">{s.icon}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section--cream testimonials">
        <div className="container">
          <span className="label fade-up">What Our Clients Say</span>
          <h2 className="split-heading">Trusted by Clients, Recommended With Confidence</h2>
          <div className="testimonials__grid stagger-cards">
            {testimonials.map((t, i) => (
              <div key={i} className="card testimonial-card">
                <div className="card__body">
                  <div className="testimonial-card__stars">{'★'.repeat(t.rating)}</div>
                  <p>"{t.text}"</p>
                  <div className="testimonial-card__author">
                    <div className="testimonial-card__avatar">{t.name[0]}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container">
          <div className="faq-section__inner">
            <div className="faq-section__text">
              <span className="label fade-up">FAQ</span>
              <h2 className="split-heading">Common Questions, Clear Answers</h2>
              <p className="fade-up">Everything you need to know before getting started.</p>
            </div>
            <div className="faq-section__accordion fade-up">
              <Accordion items={faqItems} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--gold-gradient cta-band">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Ready to Start Your Journey?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '540px', margin: '0 auto 36px' }}>
            Book a free call and get a clear plan for your visa, job or residency.
          </p>
          <div className="fade-up" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact-us" className="btn btn--white">Book a Free Consultation <span className="arrow">&rarr;</span></Link>
            <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* CONTACT BLOCK */}
      <section className="section contact-block">
        <div className="container">
          <div className="contact-block__inner">
            <div className="fade-up">
              <ConsultationForm />
            </div>
            <div className="contact-block__info fade-up">
              <h3>Visit Us</h3>
              <div className="contact-block__detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <p>301, Building 71, Zone 26, Doha, Qatar</p>
              </div>
              <div className="contact-block__detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                <div>
                  <a href="tel:+97431104888">+974 3110 4888</a>
                  <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-light)' }}>Call or WhatsApp</span>
                </div>
              </div>
              <div className="contact-block__detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href="mailto:info@aventra.qa">info@aventra.qa</a>
              </div>
              <div className="contact-block__detail">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Sat-Thu, 9am-7pm</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
