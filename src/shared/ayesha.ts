// A made-up person for presentations: an older woman with glasses, diabetes, high blood pressure
// and early dementia. Every name, number and detail is invented; the area is a real part of Abbottabad.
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
  `<rect width="640" height="400" fill="${SOFT}"/><circle cx="560" cy="70" r="38" fill="${SUN}"/>${face(210, '#e8b996', '#d8d8d2', ACCENT)}${face(430, '#c98f6b', hair, shirt)}` +
  `<g fill="none" stroke="${INK}" stroke-width="5"><circle cx="190" cy="200" r="19"/><circle cx="230" cy="200" r="19"/><path d="M209 197h2"/></g>`;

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
  meter: `<rect x="235" y="85" width="170" height="230" rx="36" fill="${BLUE}"/><rect x="258" y="115" width="124" height="90" rx="12" fill="#fff"/>` +
    `<path d="M320 132c-18 24-24 33-24 43a24 24 0 0048 0c0-10-6-19-24-43z" fill="${ACCENT}"/><circle cx="320" cy="260" r="24" fill="${SUN}"/>`,
};

export async function ayeshaData(): Promise<MyData> {
  const [sara, bilal, glasses, medicine, meter, keys] = await Promise.all([
    picture(together('#4a2f23', BLUE)), picture(together('#2b1b14', INK)),
    picture(thing(THINGS.glasses)), picture(thing(THINGS.medicine)), picture(thing(THINGS.meter)), picture(thing(THINGS.keys)),
  ]);
  return {
    version: 1,
    name: 'Ayesha',
    home: 'House 12, Street 4, Jinnahabad, Abbottabad',
    family: [
      { name: 'Sara', relationship: 'your daughter', phone: '0300 0000000', story: 'You and Sara had chai together by the kitchen window.', photo: sara },
      { name: 'Bilal', relationship: 'your son', phone: '0300 0000001', story: 'Bilal drove you up to Shimla Hill in spring.', photo: bilal },
    ],
    places: [
      { label: 'Glasses', note: 'On the table next to your bed.', photo: glasses },
      { label: 'Medicine box', note: 'Sugar and blood pressure medicines, on the kitchen shelf.', photo: medicine },
      { label: 'Sugar test kit', note: 'In the top drawer beside your bed.', photo: meter },
      { label: 'House keys', note: 'In the bowl by the front door.', photo: keys },
    ],
    habits: [
      { title: 'Fajr prayer and Quran', steps: 'Your prayer mat, tasbeeh and Quran are beside the bed.', time: '06:00' },
      { title: 'Check blood sugar', steps: 'Use the test kit before eating. Write the number in your notebook.', time: '08:00' },
      { title: 'Nashta and medicine', steps: 'Roti, egg and chai without sugar. Then take the sugar and blood pressure medicine.', time: '08:30' },
      { title: 'Zuhr prayer and lunch', steps: 'Pray, then eat roti with vegetables or daal. Drink water, no sweet drinks.', time: '13:30' },
      { title: 'Evening walk and chai', steps: 'Walk gently in the courtyard for ten minutes. Chai without sugar.', time: '17:00' },
      { title: 'Dinner, medicine and Isha', steps: 'Eat dinner, take the night medicine from the box, then pray Isha.', time: '20:00' },
    ],
  };
}

// Practice papers for the demo. Deliberately plain, stamped as samples, with no emblem, logo or official layout.
const PAPERS: [string, string, string[]][] = [
  ['CNIC (sample)', 'Identity card', ['Name: Ayesha Naseem', 'Number: 00000-0000000-0', 'Born: 00-00-1952', 'Address: Jinnahabad, Abbottabad']],
  ['Property paper (sample)', 'Property ownership', ['Owner: Ayesha Naseem', 'House 12, Street 4, Jinnahabad', 'Size: 5 marla', 'File number: SAMPLE-0001']],
  ['Prescription (sample)', 'Doctor’s note', ['Patient: Ayesha Naseem', 'Diabetes and high blood pressure', 'Medicines: as in the medicine box', 'Next visit: ask Sara']],
  ['Doctor receipt (sample)', 'Clinic receipt', ['Patient: Ayesha Naseem', 'Check-up fee: Rs 2,000', 'Blood sugar test: Rs 500', 'Paid in cash']],
  ['Electricity bill (sample)', 'Electricity bill', ['Account: 0000000', 'Month: November 2026', 'Amount: Rs 6,450', 'Status: paid']],
  ['Gas bill (sample)', 'Gas bill', ['Account: 0000000', 'Month: November 2026', 'Amount: Rs 1,870', 'Status: paid']],
];

export async function ayeshaDocuments(): Promise<{ label: string; image: string }[]> {
  return Promise.all(PAPERS.map(async ([label, title, lines]) => ({
    label,
    image: await picture(
      `<rect width="640" height="400" fill="#fff"/><rect width="640" height="80" fill="${SOFT}"/><text x="30" y="52" font-size="32" font-weight="bold" fill="${INK}">${title}</text>` +
      lines.map((line, i) => `<text x="30" y="${135 + i * 50}" font-size="26" fill="${INK}">${line}</text>`).join('') +
      `<text x="320" y="230" text-anchor="middle" transform="rotate(-18 320 230)" font-size="64" font-weight="bold" fill="${ACCENT}" opacity="0.28">SAMPLE, NOT REAL</text>` +
      `<text x="30" y="375" font-size="20" fill="#4a5d78">Made up for a demonstration</text>`),
  })));
}
