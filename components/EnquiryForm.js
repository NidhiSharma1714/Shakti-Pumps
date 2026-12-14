'use client';
import { useState } from 'react';

// There is no server yet: set NEXT_PUBLIC_ENQUIRY_ENDPOINT to a URL that accepts a POST.
// Without it, the visitor's email app opens with the message.
const ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;

const TOPICS = ['Agriculture pumps', 'Industrial pumps', 'Residential & commercial', 'Solar solutions',
  'Motors', 'Controllers & drives', 'Service & support', 'Investor relations', 'Other'];

// name, label, type, required, autocomplete
const FIELDS = [
  ['Name', 'Name', 'text', true, 'name'],
  ['Firm name', 'Firm name', 'text', false, 'organization'],
  ['Email', 'Email', 'email', true, 'email'],
  ['Phone', 'Phone', 'tel', true, 'tel'],
  ['Country', 'Country', 'text', true, 'country-name'],
  ['State', 'State', 'text', false, 'address-level1'],
  ['City', 'District / city', 'text', false, 'address-level2'],
];

export default function EnquiryForm() {
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault(); // the browser has already checked required fields
    const form = e.currentTarget;
    const data = new FormData(form);
    if (ENDPOINT) {
      setStatus('Sending…');
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', body: data });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        setStatus('Thank you. Your enquiry has been sent.');
      } catch {
        setStatus('Your enquiry could not be sent. Please email info@shaktipumps.com.');
      }
      return;
    }
    const body = [...data].map(([k, v]) => `${k}: ${v}`).join('\n');
    window.location.href = `mailto:info@shaktipumps.com?subject=${encodeURIComponent('Website enquiry: ' + data.get('Enquiry for'))}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app should open with the message filled in. Press Send there to submit it.');
  }

  return (
    <form onSubmit={submit}>
      <h2>Send an enquiry</h2>
      <p>Fields marked * are required.</p>
      <div className="fields">
        {FIELDS.map(([name, label, type, required, autoComplete]) => (
          <div key={name}>
            <label htmlFor={`f-${autoComplete}`}>{label}{required && ' *'}</label>
            <input id={`f-${autoComplete}`} name={name} type={type} required={required} autoComplete={autoComplete} />
          </div>
        ))}
        <div>
          <label htmlFor="f-topic">Enquiry for *</label>
          <select id="f-topic" name="Enquiry for" required defaultValue="">
            <option value="">Select…</option>
            {TOPICS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="full"><label htmlFor="f-message">Message</label><textarea id="f-message" name="Message" /></div>
        <label className="consent full">
          <input type="checkbox" name="Consent to SMS and calls" value="Yes" /> I agree to receive SMS and calls about this enquiry.
        </label>
      </div>
      <p style={{ marginTop: '1rem' }}><button className="btn btn-primary" type="submit">Send enquiry</button></p>
      <p className="form-status" role="status">{status}</p>
      <noscript><p>Please email <a href="mailto:info@shaktipumps.com">info@shaktipumps.com</a>.</p></noscript>
    </form>
  );
}
