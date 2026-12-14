export const SITE = 'https://shaktipumps.com';

export const NAV = [
  ['/', 'Home'],
  ['/products', 'Products & Industries'],
  ['/resources', 'Resources'],
  ['/people', 'People'],
  ['/contact', 'Contact Us'],
];

export const SOCIAL = [
  ['LinkedIn', 'https://www.linkedin.com/company/shaktipumps/'],
  ['X', 'https://x.com/ShaktiPumps'],
  ['Instagram', 'https://www.instagram.com/shaktipumps/'],
  ['Facebook', 'https://www.facebook.com/shaktipumps'],
  ['YouTube', 'https://www.youtube.com/@shaktipumps'],
];

export const INDUSTRIES = [
  { id: 'agriculture', icon: 'drop', title: 'Agriculture', url: `${SITE}/agriculture/`,
    text: 'Solar, submersible, openwell and centrifugal pumps for irrigation.',
    points: ['Built for Indian farm conditions', 'Stainless steel construction', 'Solar and grid-powered options'] },
  { id: 'industrial', icon: 'factory', title: 'Industrial', url: `${SITE}/industrial/`,
    text: 'Submersible and centrifugal pumps with customised stainless steel pumping solutions.',
    points: ['Process and utility water', 'Customised configurations', 'IE3 / IE4 surface motors'] },
  { id: 'residential', icon: 'home', title: 'Residential & Commercial', url: `${SITE}/residential-commercial/`,
    text: 'Booster, pressure-system and self-priming pumps for homes, societies and large buildings.',
    points: ['Apartments and housing societies', 'Hotels, hospitals, high-rises, malls', 'HVAC, fire-fighting, circulation'] },
  { id: 'solar', icon: 'sun', title: 'Solar Solutions', url: `${SITE}/solar-solution/`,
    text: 'Solar water pump sets for farmers, including systems under the PM-KUSUM scheme.',
    points: ['Solar pumps and controllers', 'Mounting structures and tracking', 'Remote monitoring'] },
];
