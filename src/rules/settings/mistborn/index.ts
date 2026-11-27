import { Character, MetalId } from '../../core/types';
import { CosmereSettingDefinition, TalentDefinition } from '../types';
import { ANCESTRY_TALENTS, MISTBORN_ANCESTRIES, MISTBORN_ERAS } from './ancestries';
import { MISTBORN_QUICK_ARCHETYPES } from './archetypes';
import { MISTBORN_CULTURES } from './cultures';
import { MISTBORN_STARTING_KITS } from './equipment';
import { ALL_HEROIC_TALENTS, MISTBORN_HEROIC_PATHS } from './heroicPaths';
import { ALL_METALBORN_PATH_TALENTS, MISTBORN_METALBORN_PATHS } from './metalbornPaths';
import { MISTBORN_METALS } from './metals';

export const MISTBORN_SETTING: CosmereSettingDefinition = {
  id: 'mistborn',
  name: 'Mistborn',
  worldName: 'Scadrial',
  status: 'active',
  tagline: 'Master the Metallic Arts across the Final Empire & Elendel Basin.',
  description:
    'Full Cosmere RPG Mistborn Handbook ruleset: Era 1 & Era 2, Human/Kandra/Koloss-Blooded ancestries, 6 Heroic Paths with 18 Scadrial specialties, 5 Metalborn Paths, and all 17 Allomantic & Feruchemical metals.',
  currencyPrimary: 'Boxings',
  currencySecondary: 'Clips',
  investedSystemName: 'Metallic Arts',
  eras: MISTBORN_ERAS,
  ancestries: MISTBORN_ANCESTRIES,
  cultures: MISTBORN_CULTURES,
  heroicPaths: MISTBORN_HEROIC_PATHS,
  startingKits: MISTBORN_STARTING_KITS,
  quickArchetypes: MISTBORN_QUICK_ARCHETYPES,
};

export const ALL_METAL_TALENTS: TalentDefinition[] = MISTBORN_METALS.flatMap((m) => [
  ...m.allomancyTalents,
  ...m.feruchemyTalents,
]);

export const ALL_MISTBORN_TALENTS: TalentDefinition[] = [
  ...ALL_HEROIC_TALENTS,
  ...ALL_METALBORN_PATH_TALENTS,
  ...ALL_METAL_TALENTS,
  ...ANCESTRY_TALENTS,
];

export const TALENTS_MAP: Record<string, TalentDefinition> = Object.fromEntries(
  ALL_MISTBORN_TALENTS.map((t) => [t.id, t])
);

export function checkTalentEligibility(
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
        const reqDef = TALENTS_MAP[reqId];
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

  // Metalborn mutual exclusivity for Key Talents
  if (talent.category === 'metalborn' && talent.isKeyTalent) {
    if (character.ancestryId === 'kandra') {
      reasons.push('Kandra cannot take Metalborn Paths');
    }
    const existingMetalbornKeys = [
      'misting_snap',
      'mistborn_snap',
      'ferring_heritage',
      'feruchemist_heritage',
      'twinborn_heritage',
    ].filter((k) => character.talents.includes(k));
    if (existingMetalbornKeys.length > 0 && !existingMetalbornKeys.includes(talent.id)) {
      reasons.push('Characters can only belong to one Metalborn Path');
    }
  }

  // Twinborn Resonance vs Compounding rules
  if (p.requiresDifferentTwinbornMetals) {
    const overlap = character.allomanticMetals.filter((m) =>
      character.feruchemicalMetals.includes(m)
    );
    if (overlap.length > 0 || character.allomanticMetals.length === 0 || character.feruchemicalMetals.length === 0) {
      reasons.push('Requires two DIFFERENT Allomantic & Feruchemical metals');
    }
  }
  if (p.requiresSameTwinbornMetal) {
    const overlap = character.allomanticMetals.filter((m) =>
      character.feruchemicalMetals.includes(m)
    );
    if (overlap.length === 0) {
      reasons.push('Requires MATCHING Allomantic & Feruchemical metal (Compounding)');
    }
  }

  // Metal-specific talent trees require that metal to be owned & unlocked
  if (talent.category === 'allomancy') {
    const metalId = talent.treeId.replace('metal_', '').replace('_allomancy', '') as MetalId;
    if (!character.allomanticMetals.includes(metalId)) {
      reasons.push(`Requires ${metalId} Allomancy`);
    } else if (
      character.level === 1 &&
      !character.allomanticUnlockedMetals.includes(metalId) &&
      metalId !== 'atium'
    ) {
      reasons.push(`Complete "Train Your Power" (or select Runaway Kit) to unlock ${metalId} tree`);
    }
  }
  if (talent.category === 'feruchemy') {
    const metalId = talent.treeId.replace('metal_', '').replace('_feruchemy', '') as MetalId;
    if (!character.feruchemicalMetals.includes(metalId)) {
      reasons.push(`Requires ${metalId} Feruchemy`);
    } else if (
      character.level === 1 &&
      !character.feruchemicalUnlockedMetals.includes(metalId)
    ) {
      reasons.push(`Complete "Construct Your Metalmind" (or select Keeper Kit) to unlock ${metalId} tree`);
    }
  }

  return { eligible: reasons.length === 0, reasons };
}

export { MISTBORN_METALBORN_PATHS, MISTBORN_METALS, MISTBORN_HEROIC_PATHS, MISTBORN_ANCESTRIES, MISTBORN_CULTURES, MISTBORN_STARTING_KITS, MISTBORN_ERAS, MISTBORN_QUICK_ARCHETYPES, ANCESTRY_TALENTS };
