import { Character } from '../../core/types';
import { CosmereSettingDefinition, TalentDefinition } from '../types';
import {
  STORMLIGHT_ANCESTRIES,
  STORMLIGHT_ANCESTRY_TALENTS,
  STORMLIGHT_ERAS,
} from './ancestries';
import { STORMLIGHT_QUICK_ARCHETYPES } from './archetypes';
import { STORMLIGHT_CULTURES, STORMLIGHT_EXPERTISE_SUGGESTIONS } from './cultures';
import {
  ROSHAR_ARMOR,
  ROSHAR_FABRIALS_SHOP,
  ROSHAR_GEAR_SHOP,
  ROSHAR_WEAPONS,
  STORMLIGHT_STARTING_KITS,
} from './equipment';
import { ALL_STORMLIGHT_HEROIC_TALENTS, STORMLIGHT_HEROIC_PATHS } from './heroicPaths';
import {
  ALL_RADIANT_TALENTS,
  RADIANT_ORDERS_MAP,
  STORMLIGHT_RADIANT_ORDERS,
} from './radiantPaths';
import { ALL_SURGE_TALENTS, STORMLIGHT_SURGES, SURGES_MAP } from './surges';

export const STORMLIGHT_SETTING: CosmereSettingDefinition = {
  id: 'stormlight',
  name: 'The Stormlight Archive',
  worldName: 'Roshar',
  status: 'active',
  tagline: 'Swear the Ideals, command the 10 Surges, and wield Shards across Roshar.',
  description:
    'Full Cosmere RPG Stormlight Handbook ruleset: Human & Singer (12 Forms) ancestries, 13 Rosharan cultures, 6 Heroic Paths with 18 Roshar specialties, all 9 playable Radiant Orders (+ optional Bondsmith), all 10 Surges, Shardblades, Shardplate, and Fabrials.',
  currencyPrimary: 'Marks',
  currencySecondary: 'Chips',
  investedSystemName: 'Surgebinding',
  eras: STORMLIGHT_ERAS,
  ancestries: STORMLIGHT_ANCESTRIES,
  cultures: STORMLIGHT_CULTURES,
  heroicPaths: STORMLIGHT_HEROIC_PATHS,
  startingKits: STORMLIGHT_STARTING_KITS,
  quickArchetypes: STORMLIGHT_QUICK_ARCHETYPES,
};

export const ALL_STORMLIGHT_TALENTS: TalentDefinition[] = [
  ...ALL_STORMLIGHT_HEROIC_TALENTS,
  ...ALL_RADIANT_TALENTS,
  ...ALL_SURGE_TALENTS,
  ...STORMLIGHT_ANCESTRY_TALENTS,
];

export const STORMLIGHT_TALENTS_MAP: Record<string, TalentDefinition> = Object.fromEntries(
  ALL_STORMLIGHT_TALENTS.map((t) => [t.id, t])
);

export function checkStormlightTalentEligibility(
  talent: TalentDefinition,
  character: Character
): { eligible: boolean; reasons: string[] } {
  const reasons: string[] = [];
  const p = talent.prerequisites;

  if (character.talents.includes(talent.id)) {
    return { eligible: false, reasons: ['Already acquired'] };
  }

  if (p.level && character.level < p.level) {
    reasons.push(`Requires Level ${p.level}+`);
  }

  if (p.ancestry && !p.ancestry.includes(character.ancestryId)) {
    reasons.push(`Requires ${p.ancestry.join(' or ')} ancestry`);
  }

  if (p.talents) {
    for (const reqId of p.talents) {
      if (!character.talents.includes(reqId)) {
        const reqDef = STORMLIGHT_TALENTS_MAP[reqId];
        reasons.push(`Requires talent: ${reqDef?.name ?? reqId}`);
      }
    }
  }

  if (p.skills) {
    for (const req of p.skills) {
      const curr = character.skills[req.skill] ?? 0;
      if (curr < req.rank) {
        const label = req.skill.replace('_', ' ');
        reasons.push(`Requires ${label} rank ${req.rank}+ (you have ${curr})`);
      }
    }
  }

  if (p.radiantOrder) {
    if (!character.radiantOrderId || !p.radiantOrder.includes(character.radiantOrderId)) {
      reasons.push(`Requires Radiant Order: ${p.radiantOrder.join(' / ')}`);
    }
  }

  if (p.surge) {
    const orderSurges: string[] = character.radiantOrderId
      ? [...(RADIANT_ORDERS_MAP[character.radiantOrderId]?.surges ?? [])]
      : [];
    const unlocked: string[] = character.unlockedSurges ?? [];
    if (!orderSurges.includes(p.surge) && !unlocked.includes(p.surge)) {
      reasons.push(`Requires access to the ${p.surge} Surge`);
    }
  }

  // Mutual exclusivity of Radiant First Ideal key talents (one Nahel bond Order per hero)
  if (talent.category === 'radiant' && talent.isKeyTalent) {
    const existingRadiantKeys = character.talents.filter((t) => t.endsWith('_first_ideal'));
    if (existingRadiantKeys.length > 0 && !existingRadiantKeys.includes(talent.id)) {
      reasons.push('Characters normally bond a single Radiant Order');
    }
  }

  return { eligible: reasons.length === 0, reasons };
}

export {
  STORMLIGHT_ERAS,
  STORMLIGHT_ANCESTRIES,
  STORMLIGHT_ANCESTRY_TALENTS,
  STORMLIGHT_CULTURES,
  STORMLIGHT_EXPERTISE_SUGGESTIONS,
  STORMLIGHT_HEROIC_PATHS,
  STORMLIGHT_RADIANT_ORDERS,
  RADIANT_ORDERS_MAP,
  STORMLIGHT_SURGES,
  SURGES_MAP,
  STORMLIGHT_STARTING_KITS,
  STORMLIGHT_QUICK_ARCHETYPES,
  ROSHAR_WEAPONS,
  ROSHAR_ARMOR,
  ROSHAR_GEAR_SHOP,
  ROSHAR_FABRIALS_SHOP,
};
