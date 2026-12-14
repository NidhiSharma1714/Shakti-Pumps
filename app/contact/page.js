import Image from 'next/image';
import EnquiryForm from '@/components/EnquiryForm';
import { Ext, Icon, PageHero, SectionHead } from '@/components/ui';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Enquiry form, phone numbers and offices in India and overseas.',
};

const OFFICES = [
  ['Corporate office, India', ['Silver Springs, Business Park, By-Pass Road,', 'Indore (MP) 452020'], ['0731-3635000', '+91 9179 999944']],
  ['Factory, India', ['Plot No. 401, 402 & 413, Industrial Area, Sector-3,', 'Pithampur, Dist. Dhar (MP) 454774'], ['07292-410500']],
  ['Bangladesh', ['Unique Trade Centre, 19th Floor, 8 Panthapath,', 'Karwanbazar, Dhaka 1215'], ['+88 01763 069219']],
  ['United Arab Emirates', ['Q4-267, P O Box 8521,', 'Sharjah Airport International Free Zone, Sharjah'], ['+971 65578028', '+971 5088 31589']],
  ['United States', ['740 Florida Central Parkway, Suite 1008,', 'Longwood, FL 32750'], ['+1-407-574-4001', '+1-407-574-2797']],
];

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your water needs"
        text="Sales, service or investor questions: reach us by phone, email or the form below."
        anchors={[['enquiry', 'Enquiry form'], ['global', 'Our offices']]} />

      <section className="section" id="enquiry"><div className="wrap split top">
        <EnquiryForm />
        <div>
          <Image className="frame" src="/img/factory.webp" width={1800} height={873}
            sizes="(max-width: 900px) 100vw, 570px" alt="Shakti Pumps factory building (SEZ division)" />
          <div className="card" style={{ marginTop: '1.25rem' }}>
            <h3>Direct lines</h3>
            <p>
              Toll free (India): <a href="tel:18001035555">1800-103-5555</a><br />
              Email: <a href="mailto:info@shaktipumps.com">info@shaktipumps.com</a><br />
              Media &amp; investors: <a href="mailto:cs@shaktipumpsindia.com">cs@shaktipumpsindia.com</a><br />
              Careers: <a href="mailto:hr@shaktipumps.com">hr@shaktipumps.com</a>
            </p>
            <p>Business hours: Monday to Saturday, 9:30 AM to 6:00 PM IST</p>
          </div>
        </div>
      </div></section>

      <section className="section tint" id="global"><div className="wrap">
        <SectionHead eyebrow="Global presence" title="Our offices" />
        <div className="grid">
          {OFFICES.map(([title, lines, phones]) => (
            <article key={title} className="card reveal">
              <Icon name="globe" /><h3>{title}</h3>
              <address>
                <p>{lines[0]}<br />{lines[1]}</p>
                <p>{phones.map(p => <a key={p} style={{ display: 'block' }} href={`tel:${p.replace(/[ -]/g, '')}`}>{p}</a>)}</p>
              </address>
              <Ext className="more" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(' '))}`}>
                View on map →<span className="sr-only">: {title}</span>
              </Ext>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '2rem' }}>
          <Ext className="btn btn-outline" href={`${SITE}/branch-and-overseas-offices/`}>See all Indian branch and service locations</Ext>
        </p>
      </div></section>
    </>
  );
}
