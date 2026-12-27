import homeCs from '../data/home-cs.json';
import homeEn from '../data/home-en.json';
import contactData from '../data/contact.json';

export type Lang = 'cs' | 'en';
export const langs: Lang[] = ['cs', 'en'];

export const contact = contactData;

export const routes = {
  cs: {
    home: '/cs/',
    events: '/cs/akce/',
    contact: '/cs/kontakty/',
    thanks: '/cs/dekujeme/',
    privacy: '/cs/ochrana-osobnich-udaju/',
  },
  en: {
    home: '/en/',
    events: '/en/events/',
    contact: '/en/contact/',
    thanks: '/en/thank-you/',
    privacy: '/en/privacy-policy/',
  },
} as const;

/** Vrátí odpovídající URL stejné stránky ve druhém jazyce. */
export function alternatePath(pathname: string, from: Lang): string {
  const to: Lang = from === 'cs' ? 'en' : 'cs';
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const fromRoutes = routes[from];
  const toRoutes = routes[to];
  for (const key of Object.keys(fromRoutes) as (keyof typeof fromRoutes)[]) {
    if (path === fromRoutes[key]) return toRoutes[key];
  }
  if (path.startsWith(fromRoutes.events)) {
    return toRoutes.events + path.slice(fromRoutes.events.length);
  }
  return toRoutes.home;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'cs' ? 'cs-CZ' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

export const ui = {
  cs: {
    siteName: 'Zen v pohybu',
    tagline: homeCs.tagline,
    nav: { home: 'Domů', events: 'Akce', contact: 'Kontakty' },
    menu: 'Menu',
    switchLang: 'Switch to English',
    hero: homeCs.hero,
    about: homeCs.about,
    offer: homeCs.offer,
    upcoming: homeCs.upcoming,
    faq: homeCs.faq,
    question: {
      title: homeCs.question.title,
      text: homeCs.question.text,
      email: 'E-mail',
      emailPh: 'tvuj@email.cz',
      message: 'Tvůj dotaz',
      messagePh: 'Napiš nám, co tě zajímá…',
      submit: homeCs.question.submit,
    },
    events: {
      title: 'Akce',
      intro: 'Aktuální workshopy a pobytové akce BONG! Life Zen.',
      readMore: 'Číst více a přihlásit se',
      back: '← Zpět na akce',
      date: 'Datum',
      location: 'Místo',
      empty: 'Nyní nejsou vypsané žádné kurzy, stay tuned!',
    },
    signup: {
      title: 'Přihlásit se na akci',
      text: 'Vyplň svůj e-mail a my se ti ozveme s podrobnostmi.',
      email: 'E-mail',
      emailPh: 'tvuj@email.cz',
      submit: 'Přihlásit se',
    },
    contact: {
      title: 'Kontakty',
      intro: 'Máš dotaz k lekcím nebo workshopu? Rádi se ti ozveme.',
      email: 'E-mail',
      phone: 'Telefon',
      address: 'Sídlo',
      company: 'Provozovatel',
      ico: 'IČO',
    },
    privacy: {
      link: 'Zásady ochrany osobních údajů',
      noticeBefore: 'Odesláním formuláře berete na vědomí ',
      noticeAfter: '.',
    },
    thanks: {
      title: 'Děkujeme!',
      text: 'Tvoje zpráva byla úspěšně odeslána. Brzy se ti ozveme.',
      back: 'Zpět na úvod',
    },
    footer: { rights: 'Všechna práva vyhrazena.' },
  },
  en: {
    siteName: 'Zen in Motion',
    tagline: homeEn.tagline,
    nav: { home: 'Home', events: 'Events', contact: 'Contact' },
    menu: 'Menu',
    switchLang: 'Přepnout do češtiny',
    hero: homeEn.hero,
    about: homeEn.about,
    offer: homeEn.offer,
    upcoming: homeEn.upcoming,
    faq: homeEn.faq,
    question: {
      title: homeEn.question.title,
      text: homeEn.question.text,
      email: 'Email',
      emailPh: 'your@email.com',
      message: 'Your question',
      messagePh: 'Tell us what you are curious about…',
      submit: homeEn.question.submit,
    },
    events: {
      title: 'Events',
      intro: 'Upcoming BONG! Life Zen workshops and retreats.',
      readMore: 'Read more & sign up',
      back: '← Back to events',
      date: 'Date',
      location: 'Location',
      empty: 'There are currently no courses scheduled, stay tuned!',
    },
    signup: {
      title: 'Sign up for this event',
      text: 'Leave your email and we will get back to you with details.',
      email: 'Email',
      emailPh: 'your@email.com',
      submit: 'Sign up',
    },
    contact: {
      title: 'Contact',
      intro: 'Have a question about classes or a workshop? We would love to hear from you.',
      email: 'Email',
      phone: 'Phone',
      address: 'Registered office',
      company: 'Operator',
      ico: 'ID No. (IČO)',
    },
    privacy: {
      link: 'Privacy Policy',
      noticeBefore: 'By submitting this form, you acknowledge our ',
      noticeAfter: '.',
    },
    thanks: {
      title: 'Thank you!',
      text: 'Your message has been sent successfully. We will get back to you soon.',
      back: 'Back to home',
    },
    footer: { rights: 'All rights reserved.' },
  },
} as const;

export const useT = (lang: Lang) => ui[lang];
