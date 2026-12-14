import Link from 'next/link';

const ICONS = {
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="7" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="1" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  leaf: <path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19l8-8" />,
  factory: <path d="M3 21V10l6 4v-4l6 4V4h4l2 17zM7 17h2M13 17h2" />,
  home: <path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
};

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
  );
}

export function Ext({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, anchors }) {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p>
      </div></section>
      <nav className="subnav" aria-label="On this page"><div className="wrap">
        {anchors.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div></nav>
    </>
  );
}

export function Band({ title, text, href, label }) {
  return (
    <section className="band"><div className="wrap">
      <div><h2>{title}</h2><p>{text}</p></div>
      <Link className="btn btn-ghost" href={href}>{label}</Link>
    </div></section>
  );
}
