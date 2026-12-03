/**
 * Site-wide facts. Every `null` is information KEKAMA has not supplied yet.
 * The UI renders a clear "to be confirmed" state for nulls; never fill these
 * with invented values.
 */
export const site = {
  name: 'KEKAMA',
  established: 2021,
  description:
    'KEKAMA is a technology company specializing in Artificial Intelligence and Internet of Things, delivering intelligent solutions that help businesses improve operational efficiency, enhance security, and accelerate digital transformation.',
  /** Where "Talk to Our Team" points. Switch to a contact page or mailto: once confirmed. */
  contactHref: '#footer-contact',
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },
};
