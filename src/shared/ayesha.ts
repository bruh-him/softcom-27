// A made-up person for presentations. Every name, number and address here is invented.
import type { MyData } from '../core/myData';

const INK = '#10243e', BLUE = '#1d4f91', SOFT = '#e3eefb', ACCENT = '#c4604a', SUN = '#f2c14e';

/** Draws an SVG into a JPEG, the form the app stores pictures in. */
function picture(body: string, width = 640, height = 400): Promise<string> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial, sans-serif">${body}</svg>`;
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d')!.drawImage(image, 0, 0);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    image.onerror = reject;
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}

const face = (x: number, skin: string, hair: string, shirt: string) =>
  `<path d="M${x - 95} 400v-60c0-55 40-90 95-90s95 35 95 90v60z" fill="${shirt}"/><circle cx="${x}" cy="190" r="68" fill="${hair}"/><circle cx="${x}" cy="206" r="58" fill="${skin}"/>` +
  `<path d="M${x - 30} 198q10 10 20 0M${x + 10} 198q10 10 20 0M${x - 20} 232q20 18 40 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;

const together = (hair: string, shirt: string) =>
  `<rect width="640" height="400" fill="${SOFT}"/><circle cx="560" cy="70" r="38" fill="${SUN}"/>${face(210, '#e8b996', '#d8d8d2', ACCENT)}${face(430, '#c98f6b', hair, shirt)}`;

const thing = (shape: string) => `<rect width="640" height="400" fill="${SOFT}"/><rect y="300" width="640" height="100" fill="#c9d9ef"/>${shape}`;

const THINGS = {
  keys: `<circle cx="230" cy="200" r="70" fill="none" stroke="${ACCENT}" stroke-width="34"/><path d="M300 200h210M440 200v60M500 200v45" stroke="${ACCENT}" stroke-width="34" stroke-linecap="round" fill="none"/>`,
  glasses: `<g fill="none" stroke="${INK}" stroke-width="22"><circle cx="210" cy="220" r="80"/><circle cx="430" cy="220" r="80"/><path d="M290 205q30-30 60 0M130 210L80 140M510 210l50-70"/></g>`,
  medicine: `<rect x="180" y="110" width="280" height="200" rx="26" fill="#fff" stroke="${BLUE}" stroke-width="14"/><path d="M320 160v100M270 210h100" stroke="${ACCENT}" stroke-width="34" stroke-linecap="round"/>`,
  wallet: `<rect x="160" y="130" width="320" height="190" rx="30" fill="${INK}"/><rect x="370" y="195" width="130" height="62" rx="20" fill="${SUN}"/>`,
};

export async function ayeshaData(): Promise<MyData> {
  const [sara, bilal, keys, glasses, medicine, wallet] = await Promise.all([
    picture(together('#4a2f23', BLUE)), picture(together('#2b1b14', INK)),
    picture(thing(THINGS.keys)), picture(thing(THINGS.glasses)), picture(thing(THINGS.medicine)), picture(thing(THINGS.wallet)),
  ]);
  return {
    version: 1,
    name: 'Ayesha',
    home: 'House 00, Street 0, Sample Town',
    family: [
      { name: 'Sara', relationship: 'your daughter', phone: '0300 0000000', story: 'You and Sara drank tea together by the kitchen window.', photo: sara },
      { name: 'Bilal', relationship: 'your son', phone: '0300 0000001', story: 'Bilal took you to see the garden in spring.', photo: bilal },
    ],
    places: [
      { label: 'Keys', note: 'In the blue bowl by the front door.', photo: keys },
      { label: 'Glasses', note: 'On the table next to your bed.', photo: glasses },
      { label: 'Medicine box', note: 'On the kitchen shelf, beside the kettle.', photo: medicine },
      { label: 'Wallet', note: 'In the top drawer of the cupboard.', photo: wallet },
    ],
    habits: [
      { title: 'Morning medicine', steps: 'Take it from the box beside the kettle, with water.', time: '09:00' },
      { title: 'Gentle walk', steps: 'Walk for ten minutes at home or in the garden.', time: '11:30' },
      { title: 'Lunch and water', steps: 'Eat lunch and drink a glass of water.', time: '13:30' },
      { title: 'Feed the cat', steps: 'One scoop of food in the cat’s bowl.', time: '17:00' },
      { title: 'Evening medicine', steps: 'Take it from the box beside the kettle, with water.', time: '20:00' },
    ],
  };
}
