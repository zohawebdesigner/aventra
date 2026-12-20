import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Terms() {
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
            <h1 className="split-heading">Terms & Conditions</h1>
            <p>Last updated: January 2025</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="fade-up" style={{ lineHeight: 1.9, fontWeight: 300 }}>
            <h3 style={{ marginBottom: '12px' }}>1. About Aventra</h3>
            <p>Aventra Consultancy & Services ("Aventra", "we", "us") is a consultancy registered in Doha, Qatar. We provide visa application assistance, recruitment services and immigration advisory. We are not a law firm and do not provide legal advice.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>2. Services</h3>
            <p>Our services include document preparation, application review, employer matching and general guidance on visa and immigration processes. Final decisions on visa and permit applications rest with the relevant government authority; we do not guarantee approval.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>3. Fees and Payment</h3>
            <p>All fees are quoted in the currency stated on the relevant service page or in your engagement letter. A non-refundable deposit is required to begin work on most services. The balance is due as stated in your engagement letter. Government fees, translation costs and courier charges are separate unless explicitly included.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>4. Refund Policy</h3>
            <p>Deposits are non-refundable once work has begun. If Aventra is unable to proceed with your application for reasons within our control, we will refund any fees paid beyond the deposit. Government fees paid on your behalf are non-refundable.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>5. Client Responsibilities</h3>
            <p>You agree to provide accurate, complete and truthful information. You are responsible for obtaining and providing all required documents in a timely manner. Delays caused by incomplete or inaccurate information are not the responsibility of Aventra.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>6. Disclaimer</h3>
            <p>Aventra does not guarantee the outcome of any visa, work permit or residency application. Processing times quoted are estimates based on current government timelines and may change without notice. Information on this website is for general guidance only and does not constitute legal advice.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>7. Limitation of Liability</h3>
            <p>To the fullest extent permitted by law, Aventra's total liability for any claim arising from our services is limited to the fees you have paid to us for the specific service in question.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>8. Changes to These Terms</h3>
            <p>We may update these terms from time to time. The updated version will be posted on this page with the revised date. Continued use of our services after a change constitutes acceptance of the new terms.</p>

            <h3 style={{ marginTop: '36px', marginBottom: '12px' }}>9. Contact</h3>
            <p>For questions about these terms, contact us at <a href="mailto:info@aventraconsultancy.com" style={{ color: 'var(--gold)' }}>info@aventraconsultancy.com</a> or +974 3355 7700.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
