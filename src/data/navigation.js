export const serviceNavigation = [
  { label: 'All Services Overview', path: '/services' },
  {
    label: 'Software & Web Development',
    path: '/services/software-web-development',
  },
  { label: 'IT Services & Support', path: '/services/it-services-support' },
  {
    label: 'Digital Products & Innovation',
    path: '/services/digital-products-innovation',
  },
]

export const headerNavigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services', children: serviceNavigation },
  { label: 'Our Work', path: '/work' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Contact', path: '/contact' },
]

export const footerNavigation = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Work', path: '/work' },
      { label: 'Solutions', path: '/solutions' },
    ],
  },
  {
    title: 'Services',
    links: serviceNavigation,
  },
  {
    title: 'Contact',
    links: [{ label: 'Contact', path: '/contact' }],
  },
]
