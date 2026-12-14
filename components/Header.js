'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); button.current.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header"><div className="wrap">
      <Link className="brand" href="/">
        <Image src="/img/logo.png" alt="Shakti Pumps home" width={174} height={42} priority />
      </Link>
      <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="primary-nav"
        onClick={() => setOpen(!open)}>☰ Menu</button>
      <nav className={open ? 'nav open' : 'nav'} id="primary-nav" aria-label="Primary">
        <ul>
          {NAV.map(([href, label]) => (
            <li key={href} className={href === '/contact' ? 'cta' : undefined}>
              <Link href={href} aria-current={pathname === href ? 'page' : undefined}
                onClick={() => setOpen(false)}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div></header>
  );
}
