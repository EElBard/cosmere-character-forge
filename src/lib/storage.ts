import type { Character } from '@/rules/core/types';

const STORAGE_KEY = 'cosmere_forge_characters_v1';

export function loadLocalCharacters(): Character[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Character[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getLocalCharacter(id: string): Character | null {
  return loadLocalCharacters().find((c) => c.id === id) ?? null;
}

export function saveLocalCharacter(character: Character): Character[] {
  const list = loadLocalCharacters();
  const updated: Character = {
    ...character,
    updatedAt: new Date().toISOString(),
  };
  const idx = list.findIndex((c) => c.id === updated.id);
  const next =
    idx >= 0
      ? list.map((c, i) => (i === idx ? updated : c))
      : [updated, ...list];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function deleteLocalCharacter(id: string): Character[] {
  const next = loadLocalCharacters().filter((c) => c.id !== id);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export async function saveCharacterHybrid(
  character: Character,
  isSignedIn: boolean
): Promise<{ savedLocally: boolean; syncedCloud: boolean }> {
  saveLocalCharacter(character);
  if (!isSignedIn) {
    return { savedLocally: true, syncedCloud: false };
  }
  try {
    const res = await fetch('/api/characters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ character }),
    });
    return { savedLocally: true, syncedCloud: res.ok };
  } catch {
    return { savedLocally: true, syncedCloud: false };
  }
}

export async function deleteCharacterHybrid(
  id: string,
  isSignedIn: boolean
): Promise<void> {
  deleteLocalCharacter(id);
  if (!isSignedIn) return;
  try {
    await fetch(`/api/characters/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  } catch {
    // Local delete already succeeded
  }
}

export async function fetchCloudCharacters(): Promise<Character[]> {
  try {
    const res = await fetch('/api/characters', { cache: 'no-store' });
    if (!res.ok) return [];
    const data = (await res.json()) as { characters?: Character[] };
    return Array.isArray(data.characters) ? data.characters : [];
  } catch {
    return [];
  }
}

export function mergeLocalAndCloudCharacters(
  local: Character[],
  cloud: Character[]
): Character[] {
  const map = new Map<string, Character>();
  for (const c of local) {
    map.set(c.id, c);
  }
  for (const c of cloud) {
    const existing = map.get(c.id);
    if (!existing || new Date(c.updatedAt) > new Date(existing.updatedAt)) {
      map.set(c.id, c);
    }
  }
  const merged = Array.from(map.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  }
  return merged;
}

export function exportCharacterJson(character: Character): void {
  const blob = new Blob([JSON.stringify(character, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (character.name || 'cosmere-character')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  a.href = url;
  a.download = `${safeName}-lv${character.level}.cosmere.json`;
  a.click();
  URL.revokeObjectURL(url);
}
