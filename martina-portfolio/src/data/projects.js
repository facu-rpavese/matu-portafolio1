// ─────────────────────────────────────────────────────────────
// Projects — all content here.
// Set `image` to a real path once assets are ready.
// `accent` drives the placeholder color when no image exists.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    id: 'nova-brand',
    title: 'Nova Studio',
    subtitle: 'Brand Identity & Visual System',
    category: 'Branding',
    tags: ['Brand Identity', 'Logo Design', 'Typography'],
    description:
      'hola.',
    image: null,
    accent: '#2A2420',       // warm near-black placeholder
    accentLight: '#C9A96E',  // gold highlight
    featured: true,          // featured = larger card in the grid
    link: null,
  },
  {
    id: 'pulse-ux',
    title: 'Pulse App',
    subtitle: 'UX/UI Design — Health & Wellness',
    category: 'UX/UI',
    tags: ['Figma', 'User Research', 'Prototyping'],
    description:
      'dkasdlkashdlkasjdghlkjashdgljaksdhglkasjdhlkasjhdlkasdhads{asñlkdañlsdkj',
    image: null,
    accent: '#1A2228',
    accentLight: '#6EAFC9',
    featured: true,
    link: null,
  },
  {
    id: 'tierra-campaign',
    title: 'Tierra Campaign',
    subtitle: 'Advertising & Social Content',
    category: 'Advertising',
    tags: ['Art Direction', 'Copywriting', 'Social Media'],
    description:
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    image: null,
    accent: '#221E18',
    accentLight: '#C9A06E',
    featured: false,
    link: null,
  },
  {
    id: 'lumina-photo',
    title: 'Lumina Series',
    subtitle: 'Editorial Photography',
    category: 'Photography',
    tags: ['Photography', 'Color Grading', 'Art Direction'],
    description:
      'bla bla bla bla matu matu maut soy comunicadora hablo ingles canto estos son mis proyectos sakldhalsjdhkasjdhkas',
    image: null,
    accent: '#1C1C1C',
    accentLight: '#D4C5A9',
    featured: false,
    link: null,
  },
  {
    id: 'forma-motion',
    title: 'Forma Motion',
    subtitle: 'Motion Graphics & Video',
    category: 'Video',
    tags: ['After Effects', 'Motion Graphics', 'Video Editing'],
    description:
      'bla bla bla bla matu matu maut soy comunicadora hablo ingles canto estos son mis proyectos sakldhalsjdhkasjdhkas',
    image: null,
    accent: '#1E1A28',
    accentLight: '#9B8EC9',
    featured: false,
    link: null,
  },
  {
    id: 'verde-social',
    title: 'Verde Social',
    subtitle: 'Social Media Strategy & Design',
    category: 'Marketing',
    tags: ['Content Strategy', 'Design', 'Analytics'],
    description:
      'bla bla bla bla matu matu maut soy comunicadora hablo ingles canto estos son mis proyectos sakldhalsjdhkasjdhkas',
    image: null,
    accent: '#181E1A',
    accentLight: '#6EC98A',
    featured: false,
    link: null,
  },
];

// All unique categories — used for filter tabs
export const projectCategories = [
  'All',
  ...new Set(projects.map(p => p.category)),
];