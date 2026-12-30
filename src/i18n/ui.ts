import homeCs from '../data/home-cs.json';
import homeEn from '../data/home-en.json';
import aboutCs from '../data/about-cs.json';
import aboutEn from '../data/about-en.json';
import bongCs from '../data/bong-cs.json';
import bongEn from '../data/bong-en.json';
import galleryCs from '../data/gallery-cs.json';
import galleryEn from '../data/gallery-en.json';
import footerCs from '../data/footer-cs.json';
import footerEn from '../data/footer-en.json';
import contactData from '../data/contact.json';

export type Lang = 'cs' | 'en';
export const langs: Lang[] = ['cs', 'en'];

export const contact = contactData;

export const routes = {
  cs: {
    home: '/cs/',
    bong: '/cs/o-metode-bong/',
    about: '/cs/o-nas/',
    events: '/cs/akce/',
    gallery: '/cs/podivej-se/',
    contact: '/cs/kontakty/',
    thanks: '/cs/dekujeme/',
    privacy: '/cs/ochrana-osobnich-udaju/',
  },
  en: {
    home: '/en/',
    bong: '/en/bong-method/',
    about: '/en/about/',
    events: '/en/events/',
    gallery: '/en/gallery/',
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

export const ui = {
  cs: {
    siteName: 'Zen v pohybu',
    tagline: homeCs.tagline,
    nav: {
      home: 'Domů',
      bong: 'O metodě BONG',
      about: 'O nás',
      events: 'Akce',
      gallery: 'Podívej se',
      contact: 'Ozvi se',
    },
    menu: 'Menu',
    switchLang: 'Switch to English',
    hero: homeCs.hero,
    about: homeCs.about,
    aboutPage: aboutCs,
    bongPage: bongCs,
    galleryPage: galleryCs,
    testimonials: homeCs.testimonials,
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
      title: 'Ozvi se',
      intro: 'Máš dotaz k lekcím nebo workshopu? Rádi se ti ozveme.',
      email: 'E-mail',
      phone: 'Telefon',
      address: 'Sídlo',
      company: 'Provozovatel',
      ico: 'IČO',
    },
    privacy: {
      link: footerCs.privacyLabel,
      noticeBefore: 'Odesláním formuláře berete na vědomí ',
      noticeAfter: '.',
    },
    thanks: {
      title: 'Děkujeme!',
      text: 'Tvoje zpráva byla úspěšně odeslána. Brzy se ti ozveme.',
      back: 'Zpět na úvod',
    },
    footer: footerCs,
  },
  en: {
    siteName: 'Zen in Motion',
    tagline: homeEn.tagline,
    nav: {
      home: 'Home',
      bong: 'BONG method',
      about: 'About us',
      events: 'Events',
      gallery: 'Gallery',
      contact: 'Get in touch',
    },
    menu: 'Menu',
    switchLang: 'Přepnout do češtiny',
    hero: homeEn.hero,
    about: homeEn.about,
    aboutPage: aboutEn,
    bongPage: bongEn,
    galleryPage: galleryEn,
    testimonials: homeEn.testimonials,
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
      title: 'Get in touch',
      intro: 'Have a question about classes or a workshop? We would love to hear from you.',
      email: 'Email',
      phone: 'Phone',
      address: 'Registered office',
      company: 'Operator',
      ico: 'ID No. (IČO)',
    },
    privacy: {
      link: footerEn.privacyLabel,
      noticeBefore: 'By submitting this form, you acknowledge our ',
      noticeAfter: '.',
    },
    thanks: {
      title: 'Thank you!',
      text: 'Your message has been sent successfully. We will get back to you soon.',
      back: 'Back to home',
    },
    footer: footerEn,
  },
} as const;

export const useT = (lang: Lang) => ui[lang];
