export type MemoryCard = {
  id: string;
  person: string;
  relationship: string;
  story: string;
  photoSrc: string;
  photoAlt: string;
  audioSrc?: string;
};

export type Routine = {
  id: string;
  label: string;
  instruction: string;
  memoryId: string;
  hourLocal: number;
  minuteLocal: number;
};

export type RoutineState = { version: 1; completedOnByRoutineId: Record<string, string> };

export type CompletionResult =
  | { ok: true; state: RoutineState }
  | { ok: false; error: 'unknown_routine' | 'invalid_local_date' };
