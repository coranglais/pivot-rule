import type { MarkVariant } from './lib/mark';

export const SITE = {
  name: 'Pivot Rule',
  author: 'David de la Nuez',

  // Which of the candidate marks the masthead and favicon use. The candidates
  // are compared on the /review/ page of the development server.
  mark: 'a' as MarkVariant,

  // The form ID from the Formspree dashboard: the last part of the endpoint
  // https://formspree.io/f/<id>. It is a public identifier, not a secret.
  // While it is empty, the contact form is left out of production builds.
  formspreeId: '',

  // Shown in the footer.
  links: [{ label: 'GitHub', href: 'https://github.com/coranglais' }],
};
