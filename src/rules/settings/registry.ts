import type { Character, SurgeId } from '../core/types';
import {
  ALL_MISTBORN_TALENTS,
  checkTalentEligibility as checkMistbornTalentEligibility,
  MISTBORN_ANCESTRIES,
  MISTBORN_HEROIC_PATHS,
  MISTBORN_METALBORN_PATHS,
  MISTBORN_SETTING,
  TALENTS_MAP as MISTBORN_TALENTS_MAP,
} from './mistborn';
import {
  ALL_STORMLIGHT_TALENTS,
  checkStormlightTalentEligibility,
  RADIANT_ORDERS_MAP,
  STORMLIGHT_ANCESTRIES,
  STORMLIGHT_HEROIC_PATHS,
  STORMLIGHT_SETTING,
  STORMLIGHT_TALENTS_MAP,
} from './stormlight';
import { CosmereSettingDefinition, TalentDefinition } from './types';

export const COSMERE_SETTINGS: CosmereSettingDefinition[] = [
  MISTBORN_SETTING,
  STORMLIGHT_SETTING,
];

export const SETTINGS_MAP: Record<string, CosmereSettingDefinition> = Object.fromEntries(
  COSMERE_SETTINGS.map((s) => [s.id, s])
);

export function getSetting(settingId: string): CosmereSettingDefinition {
  return SETTINGS_MAP[settingId] ?? MISTBORN_SETTING;
}

export const UNIFIED_TALENTS_MAP: Record<string, TalentDefinition> = {
  ...MISTBORN_TALENTS_MAP,
  ...STORMLIGHT_TALENTS_MAP,
};

export function getAllTalentsForSetting(settingId: string): TalentDefinition[] {
  if (settingId === 'stormlight') return ALL_STORMLIGHT_TALENTS;
  return ALL_MISTBORN_TALENTS;
}

export function getTalentById(talentId: string, settingId?: string): TalentDefinition | undefined {
  if (settingId === 'stormlight' && STORMLIGHT_TALENTS_MAP[talentId]) {
    return STORMLIGHT_TALENTS_MAP[talentId];
  }
  if (settingId === 'mistborn' && MISTBORN_TALENTS_MAP[talentId]) {
    return MISTBORN_TALENTS_MAP[talentId];
  }
  return UNIFIED_TALENTS_MAP[talentId];
}

export function checkAnyTalentEligibility(
  talent: TalentDefinition,
  character: Character
): { eligible: boolean; reasons: string[] } {
  if (character.settingId === 'stormlight') {
    return checkStormlightTalentEligibility(talent, character);
  }
  return checkMistbornTalentEligibility(talent, character);
}

export function getAncestryName(character: Character): string {
  const pool =
    character.settingId === 'stormlight'
      ? STORMLIGHT_ANCESTRIES
      : MISTBORN_ANCESTRIES;
  return (
    pool.find((a) => a.id === character.ancestryId)?.name ??
    STORMLIGHT_ANCESTRIES.find((a) => a.id === character.ancestryId)?.name ??
    MISTBORN_ANCESTRIES.find((a) => a.id === character.ancestryId)?.name ??
    'Human'
  );
}

export function getEraLabel(character: Character): string {
  const setting = getSetting(character.settingId);
  const found = setting.eras.find((e) => e.id === character.era);
  if (found) return found.name;
  if (character.era === 'era1') return 'Era 1: The Final Empire';
  if (character.era === 'era2') return 'Era 2: Elendel Basin';
  if (character.era === 'war_of_reckoning') return 'War of Reckoning (Shattered Plains)';
  if (character.era === 'true_desolation') return 'The True Desolation (Urithiru)';
  return character.settingId === 'stormlight' ? 'Open Roshar' : 'Open Scadrial';
}

export function getStartingPathLabel(character: Character): string {
  const heroic =
    (character.settingId === 'stormlight'
      ? STORMLIGHT_HEROIC_PATHS
      : MISTBORN_HEROIC_PATHS
    ).find((p) => p.id === character.startingPathId)?.name ??
    MISTBORN_METALBORN_PATHS.find((p) => p.id === character.startingPathId)?.name ??
    character.startingPathId;

  if (character.settingId === 'stormlight' && character.radiantOrderId) {
    const orderName = RADIANT_ORDERS_MAP[character.radiantOrderId]?.name.replace(' (GM-Approved)', '') ?? character.radiantOrderId;
    return `${heroic} / ${orderName}`;
  }
  if (character.metalbornPathId) {
    const mbName = MISTBORN_METALBORN_PATHS.find((p) => p.id === character.metalbornPathId)?.name;
    if (mbName && mbName !== heroic) return `${heroic} / ${mbName}`;
  }
  return heroic;
}

export function getUnlockedSurgesForCharacter(character: Character): SurgeId[] {
  const set = new Set<SurgeId>();
  if (character.radiantOrderId) {
    const order = RADIANT_ORDERS_MAP[character.radiantOrderId];
    if (order) {
      order.surges.forEach((s) => set.add(s));
    }
  }
  for (const s of character.unlockedSurges ?? []) {
    set.add(s);
  }
  return Array.from(set);
}
