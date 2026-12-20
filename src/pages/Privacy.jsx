import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Privacy() {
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
      <section className="page-hero" style={{ minHeight: '40vh' }}>
        <div className="page-hero__bg" style={{ background: 'var(--navy)' }} />
        <div className="container">
          <div className="page-hero__content">
            <h1 className="split-heading">Privacy Policy</h1>
            <p>Last updated: January 2025</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="fade-up" style={{ lineHeight: 1.9, fontWeight: 300 }}>
            <h3 style={{ marginBottom: '12px' }}>1. What We Collect</h3>
            <p>When you use our website or services, we may collect: your name, phone number, email address, nationality, passport details (when required for an application), and any other information you provide through our forms or in conversation with our consultants.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>2. How We Use Your Information</h3>
            <p>We use your information to: process your visa, work permit or residency application; communicate with you about your case; match you with employers (recruitment services); send you updates about your application status; and improve our services.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>3. Who We Share It With</h3>
            <p>We may share your information with: government authorities (as required for your application); prospective employers (recruitment services, with your consent); and trusted service providers who help us deliver our services (e.g. translation services, courier services). We do not sell your personal information to third parties.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>4. Data Security</h3>
            <p>We take reasonable steps to protect your personal information from unauthorized access, loss or misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>5. Data Retention</h3>
            <p>We retain your personal information for as long as necessary to provide our services and comply with our legal obligations. After your case is closed, we may retain records for up to 7 years for legal and regulatory purposes.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>6. Your Rights</h3>
            <p>You have the right to: request access to the personal information we hold about you; request correction of inaccurate information; request deletion of your information (subject to legal obligations); and withdraw consent for marketing communications at any time.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>7. Cookies</h3>
            <p>Our website uses cookies to improve your browsing experience and analyze site traffic. You can control cookie settings through your browser. Essential cookies are required for the site to function properly.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>8. Changes to This Policy</h3>
            <p>We may update this policy from time to time. The updated version will be posted on this page with the revised date.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>9. Contact</h3>
            <p>For privacy-related questions, contact us at <a href="mailto:info@aventraconsultancy.com" style={{ color: 'var(--gold)' }}>info@aventraconsultancy.com</a> or +974 3355 7700.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
