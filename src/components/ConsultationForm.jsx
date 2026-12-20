import { useState } from 'react';

export default function ConsultationForm({ service = '', destination = '' }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (submitted) {
    return (
      <div className="consultation-form" style={{ textAlign: 'center', padding: '64px 48px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>&#10003;</div>
        <h3>Thank you!</h3>
        <p style={{ marginTop: '12px' }}>We've received your request and will contact you on WhatsApp within one working day.</p>
      </div>
    );
  }

  return (
    <form className="consultation-form" onSubmit={handleSubmit}>
      <h3>Get a free consultation</h3>
      <p className="subtitle">Tell us what you need. A consultant will call you on WhatsApp within one working day.</p>

      <div className="form-group">
        <label>Full name</label>
        <input type="text" placeholder="As in your passport" required />
      </div>

      <div className="form-group">
        <label>WhatsApp number</label>
        <input type="tel" placeholder="+974..." required />
      </div>

      <div className="form-group">
        <label>Nationality</label>
        <input type="text" placeholder="Your nationality" required />
      </div>

      <div className="form-group">
        <label>Country you live in now</label>
        <input type="text" placeholder="Current country" required />
      </div>

      <div className="form-group">
        <label>Service</label>
        <select defaultValue={service}>
          <option value="">Select a service</option>
          <option value="Tourist Visa">Tourist Visa</option>
          <option value="Work in Europe">Work in Europe</option>
          <option value="Immigration">Immigration</option>
        </select>
      </div>

      <div className="form-group">
        <label>Destination</label>
        <input type="text" placeholder="Where do you want to go?" defaultValue={destination} />
      </div>

      <div className="form-group">
        <label>Message (optional)</label>
        <textarea placeholder="Tell us more about your plans..." rows="3" />
      </div>

      <button type="submit" className="btn btn--gold" style={{ width: '100%', justifyContent: 'center' }}>
        Request my call
        <span className="arrow">&rarr;</span>
      </button>
    </form>
  );
}
