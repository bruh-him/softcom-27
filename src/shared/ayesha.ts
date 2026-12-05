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

// Each thing sits on a soft round backdrop with a shadow, so it reads as an object.
const thing = (shape: string) => `<rect width="640" height="400" fill="${SOFT}"/><circle cx="320" cy="195" r="165" fill="#fff"/><ellipse cx="320" cy="322" rx="135" ry="14" fill="#c9d9ef"/>${shape}`;

const THINGS = {
  keys: `<g transform="rotate(-18 320 200)"><circle cx="250" cy="170" r="52" fill="none" stroke="#8ba3c4" stroke-width="12"/>` +
    `<path d="M300 196h150v26h-22v28h-30v-28h-20v20h-28v-20h-50z" fill="${SUN}"/><circle cx="276" cy="209" r="52" fill="${SUN}"/><circle cx="262" cy="209" r="15" fill="#fff"/>` +
    `<path d="M232 218l-40 62" stroke="${BLUE}" stroke-width="10"/><rect x="145" y="262" width="72" height="62" rx="18" fill="${ACCENT}"/></g>`,
  glasses: `<path d="M168 190q-28-62 22-78M472 190q28-62-22-78" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>` +
    `<g fill="#bcd6f5" stroke="${INK}" stroke-width="16"><rect x="160" y="172" width="140" height="112" rx="50"/><rect x="340" y="172" width="140" height="112" rx="50"/></g>` +
    `<path d="M300 208q20-22 40 0" fill="none" stroke="${INK}" stroke-width="14"/><path d="M188 210q14-20 38-20M368 210q14-20 38-20" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
  medicine: `<rect x="230" y="72" width="130" height="48" rx="12" fill="${INK}"/><rect x="205" y="112" width="180" height="206" rx="34" fill="${ACCENT}"/>` +
    `<rect x="205" y="165" width="180" height="100" fill="#fff"/><path d="M295 185v60M265 215h60" stroke="${ACCENT}" stroke-width="22" stroke-linecap="round"/>` +
    `<g transform="rotate(-35 430 270)"><rect x="380" y="248" width="106" height="46" rx="23" fill="${SUN}"/><path d="M433 248h30a23 23 0 010 46h-30z" fill="${BLUE}"/></g>`,
  wallet: `<rect x="200" y="98" width="190" height="90" rx="12" fill="${SUN}" transform="rotate(-8 295 143)"/><rect x="235" y="105" width="190" height="90" rx="12" fill="#7fa3d1" transform="rotate(5 330 150)"/>` +
    `<rect x="170" y="145" width="300" height="172" rx="30" fill="${BLUE}"/><rect x="186" y="161" width="268" height="140" rx="20" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 10"/>` +
    `<rect x="372" y="196" width="112" height="72" rx="24" fill="${INK}"/><circle cx="408" cy="232" r="14" fill="${SUN}"/>`,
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
