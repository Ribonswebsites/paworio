import { useSyncExternalStore } from "react";

export type Brief = {
  petName: string;
  species: string;
  age: string;
  medicines: string;
  concern: string;
  listingId: string;
};

type Vault = {
  saved: string[];
  brief: Brief;
};

const emptyBrief: Brief = {
  petName: "",
  species: "Dog",
  age: "",
  medicines: "",
  concern: "",
  listingId: "",
};

const fallback: Vault = { saved: [], brief: emptyBrief };
const KEY = "paworio-vault-v1";

let memory: Vault = fallback;
let lastRaw = "";
const listeners = new Set<() => void>();

function normalize(raw: unknown): Vault {
  if (!raw || typeof raw !== "object") return fallback;
  const value = raw as Partial<Vault>;
  return {
    saved: Array.isArray(value.saved) ? value.saved.filter((id) => typeof id === "string") : [],
    brief: { ...emptyBrief, ...(value.brief ?? {}) },
  };
}

function read(): Vault {
  if (typeof window === "undefined") return memory;
  try {
    const raw = window.localStorage.getItem(KEY) ?? "";
    if (raw !== lastRaw) {
      lastRaw = raw;
      memory = raw ? normalize(JSON.parse(raw)) : fallback;
    }
  } catch {
    memory = fallback;
    lastRaw = "";
  }
  return memory;
}

function write(next: Vault) {
  memory = next;
  const raw = JSON.stringify(next);
  lastRaw = raw;
  if (typeof window !== "undefined") window.localStorage.setItem(KEY, raw);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useVault() {
  return useSyncExternalStore(subscribe, read, () => fallback);
}

export function toggleSaved(id: string) {
  const current = read();
  const saved = current.saved.includes(id)
    ? current.saved.filter((item) => item !== id)
    : [...current.saved, id];
  write({ ...current, saved });
}

export function setBrief(patch: Partial<Brief>) {
  const current = read();
  write({ ...current, brief: { ...current.brief, ...patch } });
}

export const doctorQuestions = [
  "Who will examine my animal, and what is their specialty?",
  "Do I need a referral from my local veterinarian?",
  "Are you taking emergencies today, or appointments only?",
  "What should I bring \u2014 records, medicines, diet, insurance?",
  "What does the consult cost, and what is extra after hours?",
  "Which species or problems do you not see?",
];

export const trainerQuestions = [
  "What do you do when the animal gets it wrong? Do you use pain, fear, or startle?",
  "Which certification do you hold, and who issued it?",
  "Can I watch a full session before I commit?",
  "Will I leave with a written plan?",
  "Do you work this species, this age, and this exact problem?",
  "Is this a local lesson, an online class, or a school for trainers?",
];