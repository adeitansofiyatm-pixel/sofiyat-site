import { cases, faqs, services, site } from './content';

const person = `${site.url}/#person`;

export const himalayas = 'https://himalayas.app/@sofiyatadeitan';
export const fiverr = 'https://www.fiverr.com/sofiyatautomate';

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': person,
      name: site.fullName,
      url: site.url,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      image: `${site.url}/images/sofiyat-portrait.jpg`,
      homeLocation: { '@type': 'Country', name: 'Nigeria' },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Federal University of Maiduguri' },
        { '@type': 'CollegeOrUniversity', name: 'University of Ilorin' },
      ],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', name: 'Airtable Admin Certification' },
        { '@type': 'EducationalOccupationalCredential', name: 'Airtable No-Code AI App Builder Certification' },
        { '@type': 'EducationalOccupationalCredential', name: 'Make Foundation' },
        { '@type': 'EducationalOccupationalCredential', name: 'Make Basics' },
      ],
      knowsAbout: ['GoHighLevel', 'n8n', 'Make', 'Zapier', 'Airtable', 'Monday.com', 'CRM', 'AI agents', 'Business automation', 'Stripe invoicing', 'SOPs'],
      sameAs: [site.linkedin, site.upwork, himalayas, fiverr, site.youtube],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#service`,
      name: 'Sofiyat Adeitan, business operations and automation',
      url: site.url,
      image: `${site.url}/images/sofiyat-portrait.jpg`,
      email: site.email,
      founder: { '@id': person },
      address: { '@type': 'PostalAddress', addressCountry: 'NG' },
      areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Nigeria'],
      availableLanguage: ['English'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.t.replace(/&/g, 'and'), description: s.short, url: `${site.url}/services/#${s.slug}` },
        })),
      },
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: 'Sofiyat Adeitan', publisher: { '@id': person } },
  ],
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export function llmsText() {
  const lines = [
    '# Sofiyat Adeitan',
    '',
    '> Business operations and automation specialist for startups and growing businesses. I turn scattered tools and manual steps into one automated system, from first lead to final payment. Based in Nigeria (UTC+1), with working hours that overlap US, UK and Australian mornings.',
    '',
    '## Facts',
    `- Name: ${site.fullName}`,
    `- Role: ${site.role}`,
    '- Based in: Nigeria (UTC+1)',
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    '- Upwork: Top Rated, 100% Job Success, 5.0 rating, 1,000+ hours',
    '- Experience: 4 years in business operations, 300+ automations built since 2022',
    '- Tools: GoHighLevel, n8n, Make, Zapier, Airtable, Monday.com, Stripe, Voiceflow, Retell AI',
    '- Certifications: Airtable Admin; Airtable No-Code AI App Builder; Make Foundation; Make Basics',
    '- Education: BSc Microbiology, Federal University of Maiduguri; PGDE, University of Ilorin',
    '- Pricing: quoted per project after a free operations audit',
    '- Works with: teams of 1 to 15 people, such as coaches, clinics, agencies, real estate teams and service businesses',
    '',
    '## Services',
    ...services.map((s) => `- [${s.t.replace(/&/g, 'and')}](${site.url}/services/#${s.slug}): ${s.short}`),
    '',
    '## Case studies',
    ...cases.map((c) => `- [${c.title}](${site.url}/case-studies/${c.id}/)${c.kind === 'sample' ? ' (sample build)' : c.kind === 'paid' ? ' (paid client work)' : ''}${c.tools?.length ? ` (${c.tools.join(', ')})` : ''}`),
    '',
    '## Profiles',
    `- LinkedIn: ${site.linkedin}`,
    `- Upwork: ${site.upwork}`,
    `- Himalayas: ${himalayas}`,
    `- Fiverr: ${fiverr}`,
    `- Video walkthroughs: ${site.youtube}`,
    '',
  ];
  return lines.join('\n');
}
