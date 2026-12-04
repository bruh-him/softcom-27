// Synthetic data only. No real person is described.
import type { MemoryCard, Routine } from './contracts';

export const memory: MemoryCard = {
  id: 'memory-mint',
  person: 'Sara',
  relationship: 'your daughter',
  story: 'You and Sara planted the mint together by the kitchen window.',
  photoSrc: '/media/mint-memory.svg',
  photoAlt: 'Drawing of two people beside a pot of mint on a sunny windowsill',
};

export const routines: Routine[] = [
  {
    id: 'check-mint',
    label: 'Check the mint',
    instruction: 'Go to the kitchen window. Touch the soil. If it is dry, give the mint some water.',
    memoryId: 'memory-mint',
    hourLocal: 9,
    minuteLocal: 0,
  },
];

// Fictional person and number. Never replace these with real details in the repository.
export const profile = {
  firstName: 'Amina',
  photoSrc: '/media/profile.svg',
  photoAlt: 'Drawing of an older woman smiling',
  contactName: 'Sara (daughter)',
  contactPhone: '0300 0000000',
};

export const family = [
  { name: 'Sara', relationship: 'your daughter' },
  { name: 'Bilal', relationship: 'your son' },
  { name: 'Hana', relationship: 'your granddaughter' },
];
