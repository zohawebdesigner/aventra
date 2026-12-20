import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useFadeUp(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.fade-up');
    els.forEach((el) => {
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, deps);
  return ref;
}

export function useSplitText(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const headings = ref.current.querySelectorAll('.split-heading');
    headings.forEach((heading) => {
      const text = heading.textContent;
      heading.innerHTML = '';
      const words = text.split(' ');
      words.forEach((word, wi) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'word';
        for (let i = 0; i < word.length; i++) {
          const charSpan = document.createElement('span');
          charSpan.className = 'char';
          charSpan.textContent = word[i];
          wordSpan.appendChild(charSpan);
        }
        heading.appendChild(wordSpan);
        if (wi < words.length - 1) {
          const space = document.createElement('span');
          space.innerHTML = '&nbsp;';
          space.style.display = 'inline-block';
          heading.appendChild(space);
        }
      });

      const chars = heading.querySelectorAll('.char');
      gsap.fromTo(chars,
        { y: '110%', opacity: 0 },
        {
          y: '0%', opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.025,
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, deps);
  return ref;
}

export function useStaggerCards(selector = '.card', deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const cards = ref.current.querySelectorAll(selector);
    gsap.fromTo(cards,
      { y: 60, opacity: 0, scale: 0.96 },
      {
        y: 0, opacity: 1, scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, deps);
  return ref;
}

export function useParallax(selector, speed = 0.3, deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current.querySelector(selector);
    if (!el) return;
    gsap.to(el, {
      y: () => speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, deps);
  return ref;
}
