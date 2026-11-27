import LZString from 'lz-string';
import type { Character } from '@/rules/core/types';

// ============================================================================
// Dual-Mode Character Sharing
// 1. Instant Zero-Auth/Zero-DB compressed URL (/share#c=...) — works EVERYWHERE
// 2. Optional Neon Postgres short share link (/share/[slug]) when DB is wired
// ============================================================================

export function encodeCharacterToShareHash(character: Character): string {
  // Strip private ownerId when generating public snapshot
  const payload: Character = {
    ...character,
    ownerId: undefined,
  };
  return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeCharacterFromShareHash(encoded: string): Character | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const parsed = JSON.parse(json) as Character;
    if (!parsed || typeof parsed !== 'object' || !parsed.attributes || !parsed.settingId) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function buildInstantShareUrl(character: Character, origin: string): string {
  const token = encodeCharacterToShareHash(character);
  return `${origin}/share#c=${token}`;
}

export async function createCloudShareLink(
  character: Character,
  origin: string
): Promise<{ url: string; mode: 'cloud' | 'instant'; slug?: string }> {
  try {
    const res = await fetch('/api/share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ character }),
    });
    if (res.ok) {
      const data = (await res.json()) as { slug?: string; persisted?: boolean };
      if (data.persisted && data.slug) {
        return {
          url: `${origin}/share/${data.slug}`,
          mode: 'cloud',
          slug: data.slug,
        };
      }
    }
  } catch {
    // Graceful fallback to instant compressed URL
  }
  return {
    url: buildInstantShareUrl(character, origin),
    mode: 'instant',
  };
}
