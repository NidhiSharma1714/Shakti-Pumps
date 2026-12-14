import { Figtree } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata = {
  title: { default: 'Solar & Industrial Pumping Solutions | Shakti Pumps', template: '%s | Shakti Pumps' },
  description: 'Energy-efficient solar, submersible and industrial pumps, motors and controllers.',
  icons: { icon: '/img/favicon.png' },
};

export const viewport = { themeColor: '#08233d' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={figtree.variable} data-scroll-behavior="smooth">
      <body>
        <noscript><style>{'.menu-btn{display:none!important}.nav{display:block!important;position:static!important}.site-header .wrap{flex-wrap:wrap}'}</style></noscript>
        <a className="skip" href="#main">Skip to content</a>
        <div className="topbar"><div className="wrap">
          <span>Toll free (India): <a href="tel:18001035555">1800-103-5555</a></span>
          <span className="hours">Mon–Sat, 9:30 AM – 6:00 PM IST</span>
          <a href="mailto:info@shaktipumps.com">info@shaktipumps.com</a>
        </div></div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Wiztra AI chat agent, on every page */}
        <Script src="https://wisdom.ai-signity.com/embed/widget.js" data-agent-id="cmxhlb2ve00udmw0i9rd704ol"
          strategy="afterInteractive" />
      </body>
    </html>
  );
}
