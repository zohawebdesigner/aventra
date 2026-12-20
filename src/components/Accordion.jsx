import { useState } from 'react';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className="accordion__item">
          <button
            className={`accordion__trigger ${openIndex === i ? 'active' : ''}`}
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
          >
            <span>{item.q}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
          <div className={`accordion__content ${openIndex === i ? 'open' : ''}`}>
            <div className="accordion__body">
              <p>{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
