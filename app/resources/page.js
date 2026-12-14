import { Band, Ext, Icon, PageHero, SectionHead } from '@/components/ui';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Resources',
  description: 'Brochures, annual reports, service support and articles.',
};

const UP = `${SITE}/wp-content/uploads`;

const DOWNLOADS = [
  ['Corporate profile brochure', `${UP}/2025/06/Shakti-Corporate-Profile-Brochure-L6_Dt-17-Jul-2025.pdf`, 'PDF'],
  ['Warranty matters of submersible motors', `${UP}/2025/07/Warranty_Matters_of_Submersible_Motor_Catalog_L2_25Aug2015.pdf`, 'PDF'],
  ['Mechanical shaft seal failure', `${UP}/2025/07/Mechanical_SHAFT_SEAL_FAILURE.pdf`, 'PDF'],
  ['Press kit and logos', `${SITE}/press-kit/`, 'Web'],
];

const REPORTS = [
  ['Investor presentation, Q2 FY2026-27', `${UP}/2026/10/Investor-Presentation-Shakti-Pumps-India-Limited-Q2-FY-2026-27.pdf`, 'PDF'],
  ['Result release, Q2 FY2026-27', `${UP}/2026/10/Result-Release-Q2-FY2026-27.pdf`, 'PDF'],
  ['Annual report 2025-26', `${UP}/2026/07/Shakti-Pumps_AR_2025-26.pdf`, 'PDF'],
  ['Annual report 2024-25', `${UP}/2025/09/Annual-Report-2024-25-1.pdf`, 'PDF'],
  ['Business responsibility & sustainability report 2025-26', `${UP}/2026/07/SPIL_BRSR_SS_F8.pdf`, 'PDF'],
  ['All annual reports', `${SITE}/annual-report/`, 'Web'],
  ['All investor presentations', `${SITE}/investor-presentation/`, 'Web'],
];

const BLOGS = [
  ['How Solar Pumps Ensure Sustainable Drinking Water Solutions in India', '10 Mar 2026', 'uncategorized/solar-pumps-drinking-water-supply'],
  ['Submersible Pumps: Complete Guide for Home', '5 Feb 2026', 'uncategorized/submersible-pumps-guide'],
  ['Pumps for Home in India: Uses, Benefits & Guide', '12 Jan 2026', 'uncategorized/pumps-for-home-india'],
];

function DocList({ items }) {
  return (
    <ul className="doc-list">
      {items.map(([title, url, kind]) => <li key={url}><Ext href={url}>{title}<span>{kind}</span></Ext></li>)}
    </ul>
  );
}

export default function Resources() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Downloads, investor information and insights"
        text="Brochures, service documents, reports and articles in one place."
        anchors={[['downloads', 'Downloads'], ['investors', 'Investors'], ['service', 'Service & support'], ['insights', 'Blog & news']]} />

      <section className="section" id="downloads"><div className="wrap split top">
        <div><SectionHead eyebrow="Downloads" title="Brochures and guides" /><DocList items={DOWNLOADS} /></div>
        <div id="investors"><SectionHead eyebrow="Investors" title="Reports and presentations" /><DocList items={REPORTS} /></div>
      </div></section>

      <section className="section tint" id="service"><div className="wrap">
        <SectionHead eyebrow="Service & support" title="Help after the sale">
          A network of 266 authorised service centres across India (as stated June 2020).
        </SectionHead>
        <div className="grid">
          <div className="card"><Icon name="gear" /><h3>Service centre finder</h3>
            <p>Locate a dealer, installer or service centre by state and district.</p>
            <Ext className="more" href={`${SITE}/service-center/`}>Find a provider →</Ext></div>
          <div className="card"><Icon name="chip" /><h3>Service videos</h3>
            <p>Installation and troubleshooting walkthroughs.</p>
            <Ext className="more" href="https://www.youtube.com/@ShaktiPumpsServices/videos">Watch on YouTube →</Ext></div>
          <div className="card"><Icon name="drop" /><h3>Talk to support</h3>
            <p>Call toll free in India on 1800-103-5555.</p>
            <a className="more" href="tel:18001035555">Call now →</a></div>
        </div>
      </div></section>

      <section className="section" id="insights"><div className="wrap">
        <SectionHead eyebrow="Insights" title="From the blog" />
        <div className="grid wide">
          {BLOGS.map(([title, date, path]) => (
            <article key={path} className="card reveal">
              <span className="tag">{date}</span><h3>{title}</h3>
              <Ext className="more" href={`${SITE}/${path}/`}>Read article →</Ext>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '2rem' }} className="btn-row">
          <Ext className="btn btn-outline" href={`${SITE}/blogs/`}>All articles</Ext>
          <Ext className="btn btn-outline" href={`${SITE}/news-press-release/`}>News &amp; press releases</Ext>
        </p>
      </div></section>

      <Band title="Looking for a specific document?" href="/contact#enquiry" label="Request a document"
        text="Ask us and we will point you to it." />
    </>
  );
}
