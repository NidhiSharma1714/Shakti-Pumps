import Image from 'next/image';
import Link from 'next/link';
import { Ext } from './ui';
import { NAV, SOCIAL } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer"><div className="wrap">
      <div className="grid">
        <div>
          <Link className="brand" href="/">
            <Image src="/img/logo-white.png" alt="Shakti Pumps home" width={174} height={42} />
          </Link>
          <p>Leading manufacturing of energy-efficient pumping solutions for a sustainable future.</p>
        </div>
        <nav aria-label="Footer"><h2>Explore</h2>
          <ul>{NAV.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>
        <div><h2>Corporate office</h2>
          <address>
            Silver Springs, Business Park, By-Pass Road,<br />Indore (MP), India 452020<br />
            <a href="tel:+917313635000">0731-3635000</a><br />
            <a href="mailto:info@shaktipumps.com">info@shaktipumps.com</a>
          </address>
        </div>
        <div><h2>Follow</h2>
          <ul>{SOCIAL.map(([label, href]) => <li key={label}><Ext href={href}>{label}</Ext></li>)}</ul>
        </div>
      </div>
      <div className="legal">© 2026 Shakti Pumps (India) Ltd. All rights reserved.</div>
    </div></footer>
  );
}
