import Image from 'next/image';
import { Band, Ext, Icon, PageHero, SectionHead } from '@/components/ui';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'People',
  description: 'Board of directors, management team and careers at Shakti Pumps.',
};

const BOARD = [
  ['Mr. Dinesh Patidar', 'Chairman and Whole-Time Director'], ['Mr. Ramesh Patidar', 'Managing Director'],
  ['Mr. Sunil Patidar', 'Whole-Time Director'], ['Mr. Ashwin Bhootda', 'Whole-Time Director'],
  ['Mr. Ramakrishna Sataluri', 'Non-Executive, Non-Independent Director'], ['Mr. Bhim Singh', 'Independent Director'],
  ['Mr. V.S.S. Pavan Kumar Hari', 'Independent Director'], ['Mr. Keyur Bipinchandra Thaker', 'Independent Director'],
  ['Mr. Hirabhai Somabhai Patel', 'Independent Director'], ['Mrs. Bela Bharatendu Jani', 'Woman Independent Director'],
];

const MANAGEMENT = [['Mr. Dinesh Patel', 'Chief Financial Officer'], ['Mr. Ravi Patidar', 'Company Secretary']];

const CULTURE = [
  ['chip', 'Innovation & technology', 'Work on pumps, motors, power electronics and connected monitoring.'],
  ['leaf', 'Learning & growth', 'Training, leadership development and mentorship.'],
  ['globe', 'Teamwork & inclusion', 'Collaborate across plants, branches and international offices.'],
  ['home', 'Wellbeing', 'Flexible work policies, engagement activities and supportive leadership.'],
];

// First letters of the first and last name, skipping titles such as "Mr."
function initials(name) {
  const words = name.split(' ').filter(w => !w.endsWith('.'));
  return words[0][0] + words.at(-1)[0];
}

function People({ rows }) {
  return (
    <div className="grid">
      {rows.map(([name, role]) => (
        <article key={name} className="card person reveal">
          <span className="avatar" aria-hidden="true">{initials(name)}</span><h3>{name}</h3><p>{role}</p>
        </article>
      ))}
    </div>
  );
}

export default function PeoplePage() {
  return (
    <>
      <PageHero eyebrow="People" title="The people behind the pumps"
        text="Leadership, management and the culture that drives Shakti forward."
        anchors={[['chairman', 'Chairman'], ['board', 'Board'], ['management', 'Management'], ['careers', 'Careers']]} />

      <section className="section" id="chairman"><div className="wrap split">
        <Image className="portrait" src="/img/chairman.webp" width={700} height={692} priority
          sizes="(max-width: 900px) 100vw, 460px" alt="Portrait of Mr. Dinesh Patidar" />
        <div>
          <span className="eyebrow">Chairman and Whole-Time Director</span>
          <h2>Mr. Dinesh Patidar</h2>
          <p>Mr. Patidar joined the company in 1986, four years after it was established, and leads Shakti Pumps&apos; focus on energy efficiency, stainless steel technology and solar pumping.</p>
          <Ext className="btn btn-outline" href={`${SITE}/cmd/`}>Read full profile</Ext>
        </div>
      </div></section>

      <section className="section tint" id="board"><div className="wrap">
        <SectionHead eyebrow="Governance" title="Board of Directors" />
        <People rows={BOARD} />
      </div></section>

      <section className="section" id="management"><div className="wrap">
        <SectionHead eyebrow="Leadership" title="Managerial team" />
        <People rows={MANAGEMENT} />
      </div></section>

      <section className="section tint" id="careers"><div className="wrap">
        <SectionHead eyebrow="Life at Shakti" title="A place to grow and succeed" />
        <div className="grid">
          {CULTURE.map(([icon, title, text]) => (
            <div key={title} className="card reveal"><Icon name={icon} /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
        <p className="btn-row" style={{ marginTop: '2rem' }}>
          <Ext className="btn btn-primary" href={`${SITE}/careers/current-openings.php`}>View open positions</Ext>
          <Ext className="btn btn-outline" href={`${SITE}/life-at-shakti/`}>Life at Shakti</Ext>
        </p>
        <p><strong>Recruitment notice:</strong> Shakti Pumps does not charge any fees at any stage of the recruitment process. Report suspicious contact to <a href="mailto:hr@shaktipumps.com">hr@shaktipumps.com</a>.</p>
      </div></section>

      <Band title="Want to build with us?" href="/contact#enquiry" label="Contact us"
        text="See current vacancies or get in touch." />
    </>
  );
}
