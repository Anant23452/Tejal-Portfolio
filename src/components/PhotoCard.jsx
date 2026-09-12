import { useRef } from 'react';

export default function PhotoCard({ item, index }) {
  const card = useRef(null);
  const onMove = (e) => {
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width - .5;
    const y = (e.clientY-r.top)/r.height - .5;
    card.current.style.setProperty('--rx', `${-y*7}deg`);
    card.current.style.setProperty('--ry', `${x*9}deg`);
    card.current.style.setProperty('--mx', `${(x+.5)*100}%`);
    card.current.style.setProperty('--my', `${(y+.5)*100}%`);
  };
  const leave = () => {
    card.current.style.setProperty('--rx','0deg');
    card.current.style.setProperty('--ry','0deg');
  };
  return (
    <figure className={`photo-card tone-${item.tone}`} ref={card} onMouseMove={onMove} onMouseLeave={leave} data-reveal>
      <div className="photo-shell">
        <img src={item.src} alt={item.label} loading="lazy" />
        <div className="photo-sheen" />
      </div>
      <figcaption>
        <span>{String(index+1).padStart(2,'0')}</span>
        <div><strong>{item.label}</strong><small>{item.note}</small></div>
      </figcaption>
    </figure>
  );
}
