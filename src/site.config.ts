export const SITE = {
  name: 'Pivot Rule',
  author: 'David de la Nuez',

  // A browser tab cannot inherit the page's text color, so the favicon uses
  // one fixed mid-tone that reads on light and dark tab bars.
  faviconColor: '#a8503f',

  // The default image for link previews, in public/. It is a committed file
  // made from the page at /og-card/ on the development server. See README.md,
  // "Social sharing image".
  socialImage: { path: '/og.png', width: 1200, height: 630, alt: 'Pivot Rule, by David de la Nuez' },

  // The form ID from the Formspree dashboard: the last part of the endpoint
  // https://formspree.io/f/<id>. It is a public identifier, not a secret.
  // While it is empty, the contact form is left out of production builds.
  // This form belongs to a Formspree project of its own, restricted to
  // pivotrule.com, so it accepts messages only from the published site (D-033).
  formspreeId: 'mwlbadbk',

  // Shown in the footer.
  links: [
    { label: 'GitHub', href: 'https://github.com/coranglais' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daviddelanuez' },
  ],
};
