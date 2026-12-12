import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const clothes = ['👗', '🥻', '👚', '👘', '👖', '🧥'];
const links = [
  ['Google', import.meta.env.VITE_GOOGLE_URL || 'https://search.google.com/local/writereview?placeid=ChIJqfXRVQFCfDkRox-RbZwWUps'],
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/roshan___garments?fqnt=emwwZ3RuejdrbXI2'],
  ['WhatsApp', import.meta.env.VITE_WHATSAPP_URL || 'https://chat.whatsapp.com/JHmotak3Um11QBSlqjs6hT'],
];

function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}


function Storefront({ children }) {
  return <div className="shop" role="img" aria-label="Roshan Garments boutique with a striped awning, brass-trimmed entrance and two illuminated dress displays">
    <strong>Roshan Garments</strong><div className="awning"/>
    <div className="front"><div className="window"><i className="dress"/></div>
      <div className="door"><i/>{children}</div><div className="window"><i className="dress rose"/></div>
    </div><div className="step"/>
  </div>;
}

function App() {
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!intro) return;
    const timer = setTimeout(() => setIntro(false), 3300);
    return () => clearTimeout(timer);
  }, [intro]);
  if (intro) return <main className="intro"><Storefront>
    {Array.from({ length: 18 }, (_, i) => <span aria-hidden="true" className="garment" key={i} style={{
      '--x': i % 2 === 0 ? 'calc(-50vw - 180px)' : 'calc(50vw + 180px)',
      '--y': Math.sin(i * 2.4) * 32 + 'vh',
      '--delay': (.28 + i * .11) + 's'
    }}>{clothes[i % clothes.length]}</span>)}
    </Storefront>
  </main>;
  return <main className="landing">
    <div className="rain" aria-hidden="true">
      {Array.from({length: 30}, (_, i) => <span key={i} style={{
        left: (i + .5) / 30 * 100 + '%', '--duration': 8 + i % 6 + 's',
        '--delay': -(i * 3.71) + 's', fontSize: 16 + i % 5 * 2
      }}>{clothes[i % clothes.length]}</span>)}
    </div>
    <section><small>WOMENSWEAR</small><h1>Roshan<br/><em>Garments</em></h1>
      <nav aria-label="Shop links">{links.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer"><ServiceIcon name={name}/>{name}</a>)}</nav>
    </section>
  </main>;
}
function CreationCredit() {
  return <aside className="creation-credit" aria-label="Adverse Creation">
    <span className="credit-name">Adverse<span>.</span></span>
    <span className="credit-subtitle">CREATION</span>
  </aside>;
}

createRoot(document.getElementById('root')).render(<><App/><CreationCredit/></>);

