export interface Memory {
  ticketLabel?: string;
  place?: string;
  id: string;
  photo: string;
  caption: string;
  date?: string;
  message: string;
  tapeStyle?: 'gingham' | 'dots' | 'stripes' | 'kraft' | 'floral';
  position?: { x: number; y: number; rotate: number; scale?: number };
}
export interface SiteContent {
  meta: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    openGraphType: 'website';
    twitterCard: 'summary_large_image' | 'summary';
  };
  masthead?: string;
  edition?: string;
  layout: 'collage';
  sectionTitle?: string;
  musicCardTitle?: string;
  herName: string;
  myName: string;
  coverLabel: string;
  headline: string;
  mainMessage: string;
  finaleLetter?: string;
  memories: Memory[];
  theme: 'autumn' | 'blush' | 'ocean' | 'sage';
  music?: string;
  unlockDate?: string;
}
const herName = '[Her name]';
export const content: SiteContent = {
  meta: {
    title: `A little something for ${herName}`,
    description:
      'A seaside birthday scrapbook filled with photos, keepsakes and love letters.',
    image: '/preview.jpg',
    imageAlt: 'An illustrated seaside scrapbook with a birthday pass',
    openGraphType: 'website',
    twitterCard: 'summary_large_image',
  },
  masthead: 'Keepsake Club',
  edition: 'Birthday Edition',
  herName,
  myName: '[My name]',
  coverLabel: `For ${herName}`,
  headline: `Happy Birthday, ${herName}!`,
  mainMessage:
    '[Write your main birthday message here.]\n\n[Add a wish for the year ahead.]',
  finaleLetter: '[Write your longer love letter here.]',
  theme: 'ocean',
  layout: 'collage',
  sectionTitle: 'Our Eras',
  musicCardTitle: '[Our song]',
  memories: [
    {
      id: 'first-date',
      photo: 'memory-1.svg',
      caption: 'First date',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about first date here.]',
    },
    {
      id: 'coffee-for-two',
      photo: 'memory-2.svg',
      caption: 'Coffee for two',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about coffee for two here.]',
    },
    {
      id: 'a-little-adventure',
      photo: 'memory-3.svg',
      caption: 'A little adventure',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about a little adventure here.]',
    },
    {
      id: 'by-the-sea',
      photo: 'memory-4.svg',
      caption: 'By the sea',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about by the sea here.]',
    },
    {
      id: 'golden-hour',
      photo: 'memory-5.svg',
      caption: 'Golden hour',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about golden hour here.]',
    },
    {
      id: 'our-favorite-place',
      photo: 'memory-6.svg',
      caption: 'Our favorite place',
      date: '[Add date]',
      place: '[Add place]',
      message: '[Write about our favorite place here.]',
    },
  ],
};
