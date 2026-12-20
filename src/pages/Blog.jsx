import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  { id: 1, title: 'Portugal D1 vs D2 vs D8: Which Visa Is Right for You?', excerpt: 'A side-by-side comparison of Portugal\'s three main residence visas — who qualifies, what it costs, and how long it takes.', image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80', date: 'Dec 2024', category: 'Immigration' },
  { id: 2, title: 'How to Get a Schengen Visa from Qatar in 2025', excerpt: 'Step-by-step guide to applying for a Schengen tourist visa from Doha — documents, appointment tips, and common mistakes.', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80', date: 'Nov 2024', category: 'Tourist Visas' },
  { id: 3, title: 'Working in Croatia: What Pakistani Workers Need to Know', excerpt: 'Salaries, living costs, language, and what to expect when you arrive — an honest guide for first-time workers.', image: 'https://images.unsplash.com/photo-1555990538-1e15bfc0e56e?w=600&q=80', date: 'Oct 2024', category: 'Work in Europe' },
  { id: 4, title: 'UAE Visit Visa Changes 2025: What\'s New', excerpt: 'The UAE has updated its visa categories and fees. Here is what has changed and what it means for travellers from Qatar.', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80', date: 'Sep 2024', category: 'Tourist Visas' },
  { id: 5, title: 'Montenegro Residency: A Hidden Gem in the Balkans', excerpt: 'Low cost of living, easy residency rules, and a path to EU membership — why Montenegro is gaining attention.', image: 'https://images.unsplash.com/photo-1570200943901-aaa70cf8bae7?w=600&q=80', date: 'Aug 2024', category: 'Immigration' },
  { id: 6, title: '5 Mistakes That Get Your Visa Rejected', excerpt: 'Common errors we see every week — and how to avoid them so your application goes through the first time.', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80', date: 'Jul 2024', category: 'Tips' },
];

export default function Blog() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-up').forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      gsap.utils.toArray('.split-heading').forEach(heading => {
        const text = heading.textContent; heading.innerHTML = '';
        text.split(' ').forEach((word, wi, arr) => {
          const ws = document.createElement('span'); ws.className = 'word';
          for (const ch of word) { const c = document.createElement('span'); c.className = 'char'; c.textContent = ch; ws.appendChild(c); }
          heading.appendChild(ws);
          if (wi < arr.length - 1) { const sp = document.createElement('span'); sp.innerHTML = '&nbsp;'; sp.style.display = 'inline-block'; heading.appendChild(sp); }
        });
        gsap.fromTo(heading.querySelectorAll('.char'), { y: '110%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.025, scrollTrigger: { trigger: heading, start: 'top 85%' } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <section className="page-hero" style={{ minHeight: '50vh' }}>
        <div className="page-hero__bg"><img src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1600&q=80" alt="Blog" /></div>
        <div className="container">
          <div className="page-hero__content">
            <span className="label">Blog</span>
            <h1 className="split-heading">Guides & Updates</h1>
            <p>Practical advice on visas, work permits and immigration — written by our consultants.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3 fade-up">
            {posts.map(post => (
              <div key={post.id} className="card" style={{ cursor: 'pointer' }}>
                <img src={post.image} alt={post.title} className="card__image" />
                <div className="card__body">
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '10px', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: 500 }}>{post.category}</span>
                    <span style={{ color: 'var(--text-light)' }}>{post.date}</span>
                  </div>
                  <h4 style={{ marginBottom: '8px', lineHeight: 1.3 }}>{post.title}</h4>
                  <p style={{ fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.6 }}>{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gold-gradient" style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 className="split-heading" style={{ color: 'var(--white)' }}>Have a Question?</h2>
          <p className="fade-up" style={{ color: 'rgba(255,255,255,0.85)', margin: '0 auto 32px', maxWidth: '500px' }}>Book a free consultation and get a personal answer.</p>
          <Link to="/contact-us" className="btn btn--white fade-up">Book a Free Consultation <span className="arrow">&rarr;</span></Link>
        </div>
      </section>
    </div>
  );
}
