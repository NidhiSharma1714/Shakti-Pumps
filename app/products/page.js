import { Suspense } from 'react';
import ProductCatalogue, { CatalogueFromUrl } from '@/components/ProductCatalogue';
import { Band, Ext, Icon, PageHero, SectionHead } from '@/components/ui';
import { INDUSTRIES } from '@/lib/site';

export const metadata = {
  title: 'Products & Industries',
  description: 'Pumps, motors and controllers for agriculture, industry, buildings and solar.',
};

export default function Products() {
  return (
    <>
      <PageHero eyebrow="Products & Industries" title="Engineered to move water efficiently"
        text="Browse pumps, motors and controllers, or start from the industry you work in."
        anchors={[['range', 'Product range'], ['industries', 'Industries'], ['tools', 'Selection tools']]} />

      <section className="section" id="range"><div className="wrap">
        <SectionHead eyebrow="Product range" title="Search the catalogue" />
        <Suspense fallback={<ProductCatalogue />}><CatalogueFromUrl /></Suspense>
      </div></section>

      <section className="section tint" id="industries"><div className="wrap">
        <SectionHead eyebrow="Industries & applications" title="Solutions for every sector">
          Also serving construction and infrastructure, and government and rural development projects.
        </SectionHead>
        <div className="grid">
          {INDUSTRIES.map(i => (
            <article key={i.id} className="card industry reveal" id={i.id}>
              <Icon name={i.icon} /><h3>{i.title}</h3><p>{i.text}</p>
              <ul className="checks">{i.points.map(point => <li key={point}>{point}</li>)}</ul>
              <Ext className="more" href={i.url}>Learn more →<span className="sr-only"> about {i.title}</span></Ext>
            </article>
          ))}
        </div>
      </div></section>

      <section className="section" id="tools"><div className="wrap">
        <SectionHead eyebrow="Selection tools" title="Size your system" />
        <div className="grid wide">
          <div className="card"><Icon name="gear" /><h3>Product Selector</h3>
            <p>Find a pump that matches your flow and head requirement.</p>
            <Ext className="more" href="https://pumpsearch.shaktipumps.com/">Open selector →</Ext></div>
          <div className="card"><Icon name="sun" /><h3>Solar Pump Selection</h3>
            <p>Choose a solar pumping configuration for your site.</p>
            <Ext className="more" href="https://solar.shaktiproselector.com:8443/">Open solar tool →</Ext></div>
        </div>
      </div></section>

      <Band title="Need help choosing?" href="/contact#enquiry" label="Send an enquiry"
        text="Share your application and our team will recommend a configuration." />
    </>
  );
}
