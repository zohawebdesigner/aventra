import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '../data/testimonials';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const img = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const Icon = ({ name, className = '' }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{name}</span>
);

const heroSlides = [
  {
    label: 'Visit the world',
    h1: ['Your next journey', 'begins in ', 'Doha.'],
    sub: 'Tourist visas for the UAE, Schengen, UK, USA, Türkiye, Pakistan and Qatar, prepared with you, step by step.',
    img: img('photo-1512453979798-5ea266f8880c', 2000),
    btn1: { text: 'Explore Tourist Visas', to: '/visa-services' },
  },
  {
    label: 'Work in Europe',
    h1: ['Build a career', 'with a real ', 'contract.'],
    sub: 'Verified openings in Croatia, Bosnia & Herzegovina, Montenegro, Moldova, Portugal and Malta.',
    img: img('photo-1467269204594-9661b134dd2b', 2000),
    btn1: { text: 'See Jobs in Europe', to: '/work-in-europe' },
  },
  {
    label: 'Live abroad',
    h1: ['Make Europe', 'your next ', 'address.'],
    sub: "Residency through Portugal's D1, D2 and D8 visas, plus programs in Croatia and Montenegro.",
    img: img('photo-1555881400-74d7acaacd8b', 2000),
    btn1: { text: 'Explore Immigration', to: '/immigration' },
  },
];

const stats = [
  { n: 13, suffix: '', label: 'Destinations', icon: 'public' },
  { n: 295, suffix: '+', label: 'Open roles in Europe', icon: 'work' },
  { n: 1, suffix: ' day', label: 'WhatsApp response', icon: 'forum' },
  { n: 100, suffix: '%', label: 'Transparent fees', icon: 'verified' },
];

const services = [
  {
    icon: 'flight_takeoff', tag: 'Visit', title: 'Tourist Visas',
    desc: 'Eligibility checks, document preparation and appointment booking, so your application goes in complete.',
    img: img('photo-1488646953014-85cb44e25828', 900), to: '/visa-services',
  },
  {
    icon: 'badge', tag: 'Work', title: 'Work in Europe',
    desc: 'Skilled and experienced workers matched with employers. Every role has a stated salary and contract.',
    img: img('photo-1504307651254-35680f356dfd', 900), to: '/work-in-europe',
  },
  {
    icon: 'home_work', tag: 'Live', title: 'Immigration',
    desc: "Move with your family through Portugal's D2 and D8 visas and residency in Croatia and Montenegro.",
    img: img('photo-1534126511673-b6899657816a', 900), to: '/immigration',
  },
];

const destinations = [
  { name: 'Portugal', cat: 'Work & Residency', to: '/immigration/portugal-d2-visa', img: img('photo-1555881400-74d7acaacd8b', 900), big: true },
  { name: 'Schengen', cat: 'Tourist Visa', to: '/visa-services', img: img('photo-1502602898657-3e91760cbb34', 900) },
  { name: 'Croatia', cat: 'Jobs & Residency', to: '/work-in-europe/croatia', img: img('photo-1555990538-1e6c0e0f28c5', 900) },
  { name: 'United Kingdom', cat: 'Tourist Visa', to: '/visa-services', img: img('photo-1513635269975-59663e0ac1ad', 900) },
  { name: 'Montenegro', cat: 'Jobs & Residency', to: '/work-in-europe/montenegro', img: img('photo-1584132967334-10e028bd69f7', 900), big: true },
  { name: 'Malta', cat: 'Work Permit', to: '/work-in-europe/malta-work-permit', img: img('photo-1569949237615-e1f742dc67a8', 900) },
  { name: 'UAE', cat: 'Tourist Visa', to: '/visa-services', img: img('photo-1512453979798-5ea266f8880c', 900) },
];

const portugalRoutes = [
  { icon: 'engineering', title: 'D1 Work Visa', desc: 'For workers with a job offer. Basic salary, free accommodation and transport.', to: '/work-in-europe/portugal-d1-work-visa' },
  { icon: 'storefront', title: 'D2 Entrepreneur Visa', desc: 'For business owners and freelancers setting up in Portugal, family included.', to: '/immigration/portugal-d2-visa' },
  { icon: 'laptop_mac', title: 'D8 Digital Nomad Visa', desc: 'For remote workers earning €3,680+ a month from outside Portugal.', to: '/immigration/portugal-d8-digital-nomad-visa' },
];

const whyBullets = [
  { icon: 'route', title: 'End-to-end assistance', desc: 'From first call to boarding pass.' },
  { icon: 'bolt', title: 'Fast response', desc: 'Replies on WhatsApp within one working day.' },
  { icon: 'receipt_long', title: 'Transparent process', desc: 'Fees, documents and timelines explained before you pay.' },
  { icon: 'support_agent', title: 'Personalised support', desc: 'One consultant follows your file.' },
  { icon: 'travel_explore', title: 'Multi-country expertise', desc: 'Visas, jobs and residency across 13 destinations.' },
  { icon: 'fact_check', title: 'Documentation help', desc: 'We check every page before it is submitted.' },
];

const steps = [
  { icon: 'edit_note', title: 'Tell us your goal', desc: 'Fill in the short form or message us on WhatsApp.' },
  { icon: 'call', title: 'Free consultation', desc: 'A consultant checks your eligibility and explains costs and timelines.' },
  { icon: 'description', title: 'Prepare and apply', desc: 'We prepare your documents and submit your application with you.' },
  { icon: 'flight', title: 'Travel with confidence', desc: 'We keep you updated until your visa, permit or contract is in hand.' },
];

const portraits = [
  img('photo-1494790108377-be9c29b29330', 200),
  img('photo-1507003211169-0a1dd7228f2d', 200),
  img('photo-1438761681033-6461ffad8d80', 200),
  img('photo-1500648767791-00dcc994a43e', 200),
  img('photo-1544005313-94ddf0286df2', 200),
];

const faqItems = [
  { q: 'Is the consultation really free?', a: 'Yes. The first call is free and there is no obligation.' },
  { q: 'Can you guarantee my visa?', a: 'No one can guarantee a visa; the embassy or immigration office decides. We make sure your application is complete and correct, which gives it the best chance.' },
  { q: 'Do I need to be in Qatar to apply?', a: 'No. We work with clients in Qatar, the GCC and Pakistan. Some jobs have location rules, shown on each country page.' },
  { q: 'How do I pay?', a: 'Payment methods and stages are confirmed during your consultation. You always receive a receipt from Aventra Consultancy & Services.' },
];

function Counter({ n, suffix }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: n, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [n, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

function HeroForm() {
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => setDone(false), 5000);
    e.target.reset();
  };
  return (
    <aside className="lx-form" id="start">
      <div className="lx-form__glow" />
      {done ? (
        <div className="lx-form__done">
          <Icon name="check_circle" />
          <h3>Thank you</h3>
          <p>A consultant will contact you on WhatsApp within one working day.</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <span className="lx-eyebrow">Free consultation</span>
          <h3>Start your application</h3>
          <label className="lx-field">
            <Icon name="person" />
            <input type="text" placeholder="Full name" required />
          </label>
          <label className="lx-field">
            <Icon name="chat" />
            <input type="tel" placeholder="WhatsApp number" required />
          </label>
          <label className="lx-field">
            <Icon name="category" />
            <select defaultValue="" required>
              <option value="" disabled>Service type</option>
              <option>Tourist Visa</option>
              <option>Work in Europe</option>
              <option>Immigration</option>
            </select>
            <Icon name="expand_more" className="lx-field__chev" />
          </label>
          <label className="lx-field">
            <Icon name="location_on" />
            <select defaultValue="" required>
              <option value="" disabled>Destination</option>
              <option>UAE</option><option>Qatar</option><option>Schengen</option>
              <option>UK</option><option>USA</option><option>Croatia</option><option>Portugal</option>
            </select>
            <Icon name="expand_more" className="lx-field__chev" />
          </label>
          <button type="submit" className="lx-btn lx-btn--gold lx-btn--block">
            Request my call <Icon name="arrow_forward" />
          </button>
          <p className="lx-form__note"><Icon name="lock" /> Your details stay private. No obligation.</p>
        </form>
      )}
    </aside>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    document.body.classList.add('is-home');
    return () => document.body.classList.remove('is-home');
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSlide(p => (p + 1) % heroSlides.length), 7000);
    return () => clearInterval(timer);
  }, [slide]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
      gsap.utils.toArray('.reveal-group').forEach(group => {
        gsap.fromTo(group.children, { y: 60, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        });
      });
      gsap.utils.toArray('.parallax').forEach(el => {
        gsap.to(el, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const go = (d) => setSlide(p => (p + d + heroSlides.length) % heroSlides.length);
  const cur = heroSlides[slide];

  return (
    <div ref={pageRef} className="home lx">
      {/* HERO */}
      <section className="lx-hero">
        <div className="lx-hero__slides">
          {heroSlides.map((s, i) => (
            <div key={i} className={`lx-hero__slide ${i === slide ? 'active' : ''}`}>
              <img src={s.img} alt="" />
            </div>
          ))}
        </div>
        <div className="lx-hero__shade" />
        <div className="lx-hero__lines" />

        <div className="lx-hero__inner lx-container">
          <div className="lx-hero__copy" key={slide}>
            <span className="lx-pill"><span className="lx-pill__dot" />{cur.label}</span>
            <h1>
              {cur.h1[0]}<br />
              {cur.h1[1]}<em>{cur.h1[2]}</em>
            </h1>
            <p>{cur.sub}</p>
            <div className="lx-hero__actions">
              <Link to={cur.btn1.to} className="lx-btn lx-btn--gold">{cur.btn1.text} <Icon name="arrow_forward" /></Link>
              <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost">
                <Icon name="chat" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <HeroForm />
        </div>

        <div className="lx-hero__controls lx-container">
          <div className="lx-hero__count">
            <strong>0{slide + 1}</strong><span /> <small>0{heroSlides.length}</small>
          </div>
          <div className="lx-hero__bars">
            {heroSlides.map((s, i) => (
              <button key={i} className={i === slide ? 'active' : ''} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}: ${s.label}`}>
                <i key={i === slide ? `a${slide}` : i} />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="lx-hero__arrows">
            <button onClick={() => go(-1)} aria-label="Previous slide"><Icon name="west" /></button>
            <button onClick={() => go(1)} aria-label="Next slide"><Icon name="east" /></button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="lx-stats lx-container">
        <div className="lx-stats__grid reveal">
          {stats.map((s, i) => (
            <div key={i} className="lx-stats__item">
              <Icon name={s.icon} />
              <div>
                <strong><Counter n={s.n} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="lx-section">
        <div className="lx-container">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">What we do</span>
            <h2>One team for <em>every step</em> abroad</h2>
            <p>Whether you are visiting, working or relocating, a single consultant follows your file from first call to arrival.</p>
          </header>
          <div className="lx-services reveal-group">
            {services.map(s => (
              <Link key={s.title} to={s.to} className="lx-service">
                <div className="lx-service__arch">
                  <img src={s.img} alt={s.title} loading="lazy" />
                  <span className="lx-service__tag">{s.tag}</span>
                </div>
                <div className="lx-service__body">
                  <span className="lx-service__icon"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="lx-link">Discover <Icon name="arrow_right_alt" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="lx-section lx-section--dark lx-dest">
        <div className="lx-marble" />
        <div className="lx-container">
          <header className="lx-head lx-head--split reveal">
            <div>
              <span className="lx-eyebrow">Destinations</span>
              <h2>Where do you want <em>to go?</em></h2>
            </div>
            <p>Thirteen destinations across visas, jobs and residency. Pick one and we will show you the way.</p>
          </header>
          <div className="lx-dest__grid reveal-group">
            {destinations.map(d => (
              <Link key={d.name} to={d.to} className={`lx-tile ${d.big ? 'lx-tile--big' : ''}`}>
                <img src={d.img} alt={d.name} loading="lazy" />
                <div className="lx-tile__info">
                  <span>{d.cat}</span>
                  <h3>{d.name}</h3>
                </div>
                <span className="lx-tile__go"><Icon name="north_east" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTUGAL */}
      <section className="lx-section lx-portugal">
        <div className="lx-container lx-portugal__grid">
          <div className="lx-portugal__media reveal">
            <div className="lx-arch lx-arch--lg">
              <img src={img('photo-1555881400-74d7acaacd8b', 1000)} alt="Lisbon, Portugal" loading="lazy" />
            </div>
            <div className="lx-float">
              <Icon name="verified" />
              <div><strong>2-year permit</strong><span>Path to permanent residence</span></div>
            </div>
          </div>
          <div className="lx-portugal__text">
            <span className="lx-eyebrow reveal">New at Aventra</span>
            <h2 className="reveal">Three ways to <em>live in Portugal</em></h2>
            <p className="reveal">Portugal offers a 2-year residence permit and a path to permanent residence. Choose the route that fits you.</p>
            <div className="lx-routes reveal-group">
              {portugalRoutes.map(r => (
                <Link key={r.title} to={r.to} className="lx-route">
                  <span className="lx-route__icon"><Icon name={r.icon} /></span>
                  <div><h4>{r.title}</h4><p>{r.desc}</p></div>
                  <Icon name="arrow_forward" className="lx-route__go" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="lx-section lx-section--ivory lx-why">
        <div className="lx-container">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">Why Aventra</span>
            <h2>More than a visa. <em>A journey</em> you can navigate with confidence.</h2>
          </header>
          <div className="lx-why__grid reveal-group">
            {whyBullets.map(b => (
              <article key={b.title} className="lx-why__card">
                <span className="lx-why__icon"><Icon name={b.icon} /></span>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="lx-section lx-process">
        <div className="lx-process__bg"><img className="parallax" src={img('photo-1436491865332-7a61a109cc05', 2000)} alt="" loading="lazy" /></div>
        <div className="lx-process__veil" />
        <div className="lx-container lx-process__inner">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">How it works</span>
            <h2>From your first question to your <em>final destination</em></h2>
          </header>
          <div className="lx-steps reveal-group">
            {steps.map((s, i) => (
              <div key={s.title} className="lx-step">
                <span className="lx-step__num">0{i + 1}</span>
                <span className="lx-step__icon"><Icon name={s.icon} /></span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="lx-section lx-section--ivory">
        <div className="lx-container">
          <header className="lx-head reveal">
            <span className="lx-eyebrow">Client stories</span>
            <h2>Trusted by clients, <em>recommended</em> with confidence</h2>
          </header>
          <div className="lx-testi reveal-group">
            {testimonials.slice(0, 3).map((t, i) => (
              <figure key={i} className="lx-quote">
                <Icon name="format_quote" className="lx-quote__mark" />
                <div className="lx-quote__stars">
                  {Array.from({ length: t.rating }).map((_, k) => <Icon key={k} name="star" />)}
                </div>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <img src={portraits[i]} alt={t.name} loading="lazy" />
                  <div><strong>{t.name}</strong><span>{t.location}</span></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lx-section lx-faq">
        <div className="lx-container lx-faq__grid">
          <div className="lx-faq__side reveal">
            <span className="lx-eyebrow">FAQ</span>
            <h2>Common questions, <em>clear answers</em></h2>
            <p>Everything you need to know before getting started.</p>
            <div className="lx-arch lx-arch--sm">
              <img src={img('photo-1521737604893-d14cc237f11d', 800)} alt="Aventra consultants" loading="lazy" />
            </div>
          </div>
          <div className="lx-faq__list reveal">
            {faqItems.map((f, i) => (
              <div key={i} className={`lx-faq__item ${openFaq === i ? 'open' : ''}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  <span>{f.q}</span>
                  <Icon name={openFaq === i ? 'remove' : 'add'} />
                </button>
                <div className="lx-faq__a"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="lx-cta">
        <img className="lx-cta__bg" src={img('photo-1488085061387-422e29b40080', 2000)} alt="" loading="lazy" />
        <div className="lx-cta__veil" />
        <div className="lx-container lx-cta__inner reveal">
          <span className="lx-eyebrow">Your move</span>
          <h2>Ready to start <em>your journey?</em></h2>
          <p>Book a free call and get a clear plan for your visa, job or residency.</p>
          <div className="lx-hero__actions" style={{ justifyContent: 'center' }}>
            <Link to="/contact-us" className="lx-btn lx-btn--gold">Book a free consultation <Icon name="arrow_forward" /></Link>
            <a href="https://wa.me/97431104888" target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--ghost"><Icon name="chat" /> WhatsApp us</a>
          </div>
          <ul className="lx-cta__info">
            <li><Icon name="location_on" /> 301, Building 71, Zone 26, Doha</li>
            <li><Icon name="call" /> <a href="tel:+97431104888">+974 3110 4888</a></li>
            <li><Icon name="mail" /> <a href="mailto:info@aventra.qa">info@aventra.qa</a></li>
            <li><Icon name="schedule" /> Sat–Thu, 9am–7pm</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
