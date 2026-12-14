import Image from 'next/image';
import Link from 'next/link';
import { Band, Icon, SectionHead } from '@/components/ui';
import { INDUSTRIES } from '@/lib/site';

const STATS = [['1982', 'Established'], ['100+', 'Countries served'], ['1200+', 'Pumping solutions'],
  ['120+', 'Patents & innovations'], ['30+', 'Global certifications']];

const SERIES = [
  ['sun', 'Solar Series', 'Solar-powered pump sets that cut running costs where the grid is unreliable.', 'pumps'],
  ['gear', 'Motors', 'Submersible, surface, EV and synchronous motors engineered for efficiency.', 'motors'],
  ['chip', 'Controllers & Drives', 'Universal drives, smart starters and inverters with remote monitoring.', 'controllers'],
];

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <span className="eyebrow">Innovating for tomorrow, delivering excellence today</span>
        <h1>Energy-efficient solar and industrial pumping solutions</h1>
        <p>From farms to factories to high-rises, Shakti Pumps moves water with less energy, in over 100 countries.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/products">Explore products</Link>
          <Link className="btn btn-ghost" href="/contact">Talk to our team</Link>
        </div>
      </div></section>

      <section className="stats" aria-label="Company highlights"><div className="wrap">
        <dl>{STATS.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div></section>

      <section className="section"><div className="wrap split">
        <div>
          <span className="eyebrow">About Shakti</span>
          <h2>Quality, a way of life</h2>
          <p>For over four decades Shakti Pumps has designed and manufactured pumps, motors and controllers for efficient water management. We don&apos;t just build pumps, we build a better future.</p>
          <ul className="checks">
            <li>ISO 9001:2015 certified</li>
            <li>First Indian company with a BEE 5-Star rating for pumps</li>
            <li>Stainless steel manufacturing expertise</li>
          </ul>
          <Link className="btn btn-outline" href="/people">Meet our leadership</Link>
        </div>
        <Image className="frame reveal" src="/img/headquarters.webp" width={1024} height={708}
          sizes="(max-width: 900px) 100vw, 570px" alt="Glass and steel facade of a Shakti Pumps office building" />
      </div></section>

      <section className="section tint"><div className="wrap">
        <SectionHead eyebrow="Industries we serve" title="Find the right pump for your industry" />
        <div className="grid">
          {INDUSTRIES.map(i => (
            <Link key={i.id} className="card reveal" href={`/products#${i.id}`}>
              <Icon name={i.icon} /><h3>{i.title}</h3><p>{i.text}</p><span className="more">Explore →</span>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead eyebrow="Innovative product series" title="Pump, motor and control from one maker" />
        <div className="grid wide">
          {SERIES.map(([icon, title, text, category]) => (
            <Link key={title} className="card reveal" href={`/products?category=${category}#range`}>
              <Icon name={icon} /><h3>{title}</h3><p>{text}</p><span className="more">View range →</span>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="section dark"><div className="wrap split">
        <Image className="frame reveal" src="/img/manufacturing.webp" width={1199} height={700}
          sizes="(max-width: 900px) 100vw, 570px" alt="Technicians assembling pumps and controllers on the Shakti factory floor" />
        <div>
          <span className="eyebrow">Sustainability at the core</span>
          <h2>Less energy, more water</h2>
          <p>Solar pumping and high-efficiency design help farmers, industry and communities reduce energy use and emissions.</p>
          <div className="figures">
            <div><Icon name="leaf" /><h3>50K tons</h3><p>Carbon offset</p></div>
            <div><Icon name="drop" /><h3>1M+ gallons</h3><p>Water saved</p></div>
            <div><Icon name="sun" /><h3>90%</h3><p>Energy-efficient products</p></div>
          </div>
        </div>
      </div></section>

      <Band title="Present in over 100 countries" href="/contact#global" label="Find an office"
        text="Offices in India, Bangladesh, the UAE and the USA, backed by a dealer and service network." />
    </>
  );
}
