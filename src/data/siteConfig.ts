export interface InspirationItem {
  id: string;
  label: string;
  screenshotPath: string;
  alt: string;
  date: string;
  rotation: number;
}

export interface SiteConfig {
  openingEyebrow?: string;
  openingHeadingLine1: string;
  openingHeadingLine2: string;
  openingSubtitle: string;
  galleryHeading: string;
  inspirationHeading: string;
  inspirationMoments: InspirationItem[];
  giftHeading: string;
  giftSubtitle: string;
  unwrapButtonLabel: string;
  platformName: string;
  revealSubtitle: string;
  enterButtonLabel: string;
  destinationUrl: string;
  logoPath: string;
  logoSurface: 'none' | 'ivory-card';
  musicEnabled: boolean;
  musicPath: string;
  footerNote: string;
}

export const siteConfig: SiteConfig = {
  openingEyebrow: '',
  openingHeadingLine1: 'Merry Christmas,',
  openingHeadingLine2: 'Bum Bum.',
  openingSubtitle: "There's something I made for you...",
  galleryHeading: 'Our year so far',
  inspirationHeading: 'Remember this?',
  inspirationMoments: [
    {
      id: 'inspiration-01',
      label: 'How it all started',
      screenshotPath: 'assets/screenshots/how_it_all_started.jpeg',
      alt: 'First conversation screenshot',
      date: 'OCTOBER 29, 2026',
      rotation: -1.5,
    },
    {
      id: 'inspiration-02',
      label: 'How it became our thing',
      screenshotPath: 'assets/screenshots/how_it_became_our_thing.jpeg',
      alt: 'Second conversation screenshot',
      date: 'NOVEMBER 9, 2026',
      rotation: 1.5,
    },
  ],
  giftHeading: 'And now... your Christmas present.',
  giftSubtitle: 'Ready to unwrap?',
  unwrapButtonLabel: 'Unwrap your gift',
  platformName: 'Eat For Me',
  revealSubtitle: 'A little something made just for you.',
  enterButtonLabel: 'Open your gift',
  destinationUrl: 'https://eatforme.vercel.app',
  logoPath: 'assets/logo/app-icon-source.jpeg',
  logoSurface: 'ivory-card',
  musicEnabled: false,
  musicPath: 'assets/music/theme.mp3',
  footerNote:
    'Wishing you the warmest holidays and the brightest new year. Thank you for being my favorite part of this one.',
};
