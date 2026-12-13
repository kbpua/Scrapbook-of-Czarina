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
  finaleVideoUrl?: string;
  memories: Memory[];
  theme: 'autumn' | 'blush' | 'ocean' | 'sage';
  music?: string;
  unlockDate?: string;
}
const herName = 'Czarina';
export const content: SiteContent = {
  meta: {
    title: `To my most beloved ${herName}`,
    description:
      'A scrapbook that is filled with our beloved memories together.',
    image: '/preview.jpg',
    imageAlt: 'An illustrated seaside scrapbook with a birthday pass',
    openGraphType: 'website',
    twitterCard: 'summary_large_image',
  },
  masthead: 'Keepsake Club',
  edition: 'Birthday Edition',
  herName,
  myName: 'Kurt',
  coverLabel: 'For my most beloved',
  headline: `Happy Birthday, ${herName}!`,
  mainMessage:
    'Happiest birthday to my most beloved, Czarina! Ever since you have came into my life a lot of the things that I do have changed for the better. You are my inspiration to do better, to work harder, and to try my best to achieve my dreams. Enjoy this special day of yours my special person! You deserve the world and I will do everthing in my power to give it to you if I can! I love you beyond words! \n\nI look forward to more memories with you, my love! To spending eternity with you!',
  finaleVideoUrl: 'https://www.youtube.com/watch?v=XToA-1dZYWA&t=1s',
  theme: 'ocean',
  layout: 'collage',
  sectionTitle: 'Our Eras',
  musicCardTitle: 'Pasilyo by SunKissed Lola',
  memories: [
    {
      id: 'first-date',
      photo: 'First-date.jpg',
      caption: 'First datee',
      date: 'June 10, 2026',
      place: 'Greenhills Mall',
      message: 'This is our first date together. I am so glad that we both took the risk to try and test the waters, I feel so grateful that you provided me with the trust to be able to prove myself to you. I promise to stay consistent with you my love!',
    },
    {
      id: 'coffee-date',
      photo: 'Coffee-shop.jpg',
      caption: 'Coffee datee',
      date: 'July 2, 2026',
      place: 'Starbucks',
      message: 'I believe this is our first coffee date together, it was such a fun and memorable experience where we planned to do much together but just ended up talking and enjoying the moment. I remember your joke about my grandmother HAHAHAHA, I really love your humor my baby Czarinaa! ',
    },
    {
      id: 'toy-story-movie',
      photo: 'Toy-Story.jpg',
      caption: 'Rockwell movie datee',
      date: 'July 4, 2026',
      place: 'Rockwell',
      message: 'This is the my first attempt to try and court you, my love. It was a little rushed HAHAHAHA and I apologize. I am really glad that fate to bring us together babyy, I just really knew at the moment that you are the one for me. That is the reason why I tried courting my baby so earlyy. I am so happy that you accepted my feelings and I promise to never ruin your trust, my lovee.',
    },
    {
      id: 'by-the-sea',
      photo: 'Meeting-the-fam.jpg',
      caption: 'Meeting the familyy :DD',
      date: 'July 19, 2026',
      place: 'Greenhills Mall',
      message: 'This is the day that you finally met family! You are the first woman that I ever felt was worth to introduce to my family. It is just natural to have such a perfect woman that I love so much meet my family. I was really glad to see you that you fit in, and I am really happy that you are part of the family now. It is like the first step to being officially together with you. You are one of the Puas now my babyy. I love you so much!',
    },
    {
      id: 'golden-hour',
      photo: 'Officially-yours.jpg',
      caption: 'Officially yours my lovee',
      date: 'October 28, 2026',
      place: 'Samgyup Place in Manila',
      message: 'This is the day that we officially became a couple. The moment that I officially became yours. The moment that you started recording, I did not really expect that you were answering my feelings, the moment was very much surreal with me hehehe. It was just a moment that I will never forget, October 28, 2026, the moment that I officially became yours. This might very well be our first step towards etertinity together my love. I was just in disbelief that the woman of my dreams, the woman that I prayed for is finally mine. Thank you so much for coming into my life Czarina. I love you so much my most belovedd!',
    },
    {
      id: 'our-favorite-place',
      photo: 'Coating.jpg',
      caption: 'White Coating of my babyy',
      date: 'November 28, 2026',
      place: 'College of Pharmacy, UP Manila',
      message: 'This is the day of your coating my lovee, it is the very first achievement or milestone of yours that I got to witness. I am so proud of you my lovee, I am a witness to every effort that you pour in, I am a witness to your nights that do not even have much sleep but you continue to push through. Continue to chase your dreams my beloved Czarina, I will always be right here to support you and be your number one fan. To more of your countless achievements my babyy! I love you so much! Again, happy birthday my lovee! Enjoy the rest of this day!',
    },
  ],
};
