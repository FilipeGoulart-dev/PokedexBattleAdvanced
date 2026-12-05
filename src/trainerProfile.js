import { BASE } from './assetPath.js';
export const TRAINER_NAME_LIMIT = 24;
export const DEFAULT_TRAINER_NAME = 'Treinador';
export const DEFAULT_TRAINER_AVATAR = 'rival_early';

// Original FireRed/LeafGreen trainer sprites, shared with the reference guide.
// These are not claimed to be assets extracted from Battle Advanced.
export const trainerAvatars = [
  { id: 'red', name: 'Red' },
  { id: 'leaf', name: 'Leaf' },
  { id: 'rival_early', name: 'Rival' },
  { id: 'brock', name: 'Brock' },
  { id: 'misty', name: 'Misty' },
  { id: 'lt_surge', name: 'Lt. Surge' },
  { id: 'erika', name: 'Erika' },
  { id: 'koga', name: 'Koga' },
  { id: 'sabrina', name: 'Sabrina' },
  { id: 'blaine', name: 'Blaine' },
  { id: 'giovanni', name: 'Giovanni' },
  { id: 'lorelei', name: 'Lorelei' },
  { id: 'bruno', name: 'Bruno' },
  { id: 'agatha', name: 'Agatha' },
  { id: 'lance', name: 'Lance' },
  { id: 'champion_rival', name: 'Rival campeão' },
  { id: 'oak', name: 'Professor Oak' },
];

export function cleanTrainerName(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, TRAINER_NAME_LIMIT)
    .trim();
}

export function resolveTrainerProfile(name, avatarId) {
  return {
    name: cleanTrainerName(name) || DEFAULT_TRAINER_NAME,
    avatar:
      trainerAvatars.find((avatar) => avatar.id === avatarId) ||
      trainerAvatars.find((avatar) => avatar.id === DEFAULT_TRAINER_AVATAR),
  };
}

export function trainerAvatarPath(avatar) {
  return `${BASE}trainers/${avatar.id}.png`;
}

export const ONBOARDING_STORAGE_KEY = 'pokeatlas-onboarded';

export function hasCompletedOnboarding(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return false;
    return raw === 'true' || JSON.parse(raw) === true;
  } catch {
    return false;
  }
}

export function markOnboardingCompleted(storage = globalThis.localStorage) {
  try {
    storage?.setItem(ONBOARDING_STORAGE_KEY, 'true');
  } catch {}
}
