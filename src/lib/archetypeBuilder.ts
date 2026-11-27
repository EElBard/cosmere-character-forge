import { nanoid } from 'nanoid';
import type { Character, MetalId } from '@/rules/core/types';
import type { QuickArchetypeDefinition } from '@/rules/settings/types';
import {
  computeDerivedStats,
  createBlankCharacter,
  getStartingPathGrantedSkills,
  getStartingPathKeyTalent,
} from '@/rules/core/rules';
import { MISTBORN_STARTING_KITS } from '@/rules/settings/mistborn';

export function buildCharacterFromArchetype(
  arch: QuickArchetypeDefinition,
  level = 1
): Character {
  const base = createBlankCharacter(nanoid(12));
  const granted = getStartingPathGrantedSkills(arch.startingPathId);
  const mergedSkills: Record<string, number> = { ...granted };
  for (const [k, v] of Object.entries(arch.chosenSkills)) {
    mergedSkills[k] = (mergedSkills[k] ?? 0) + v;
  }

  const keyTalent = getStartingPathKeyTalent(arch.startingPathId);
  const talents = [keyTalent];
  if (arch.ancestryId === 'human' && arch.bonusTalentId && !talents.includes(arch.bonusTalentId)) {
    talents.push(arch.bonusTalentId);
  }
  if (arch.ancestryId === 'kandra') {
    talents.push('natural_form', 'kandra_disguise');
  }
  if (arch.ancestryId === 'koloss_blooded') {
    talents.push('koloss_stamina');
  }

  const kit = MISTBORN_STARTING_KITS.find((k) => k.id === arch.startingKitId);
  const isEra1 = arch.era === 'era1';
  const rawWeapons = kit ? (isEra1 ? kit.era1Weapons : kit.era2Weapons) : [];
  const rawItems = kit ? (isEra1 ? kit.era1Items : kit.era2Items) : [];

  const allomanticMetals = arch.allomanticMetals as MetalId[];
  const feruchemicalMetals = arch.feruchemicalMetals as MetalId[];
  const unlockAllo =
    Boolean(kit?.completesAllomancyGoal) || level >= 2 ? [...allomanticMetals] : [];
  const unlockFeru =
    Boolean(kit?.completesFeruchemyGoal) || level >= 2 ? [...feruchemicalMetals] : [];

  const allomancyState: Character['live']['allomancyState'] = {};
  allomanticMetals.forEach((m) => {
    allomancyState[m] = {
      metal: m,
      unlocked: unlockAllo.includes(m) || m === 'atium',
      vials: 4,
      burning: false,
      flaring: false,
      roundsRemaining: 0,
    };
  });

  const feruchemyState: Character['live']['feruchemyState'] = {};
  feruchemicalMetals.forEach((m) => {
    feruchemyState[m] = {
      metal: m,
      form: `${m[0].toUpperCase()}${m.slice(1)} Bracer`,
      charges: unlockFeru.includes(m) ? 3 : 0,
      maxCharges: 5,
      state: 'idle',
      intensity: 1,
    };
  });

  const goals: Character['goals'] = [];
  if (allomanticMetals.length > 0 && unlockAllo.length === 0) {
    goals.push({
      id: 'goal_train_power',
      title: 'Train Your Power',
      description:
        'Practice burning your metal under pressure to unlock its Full Power and talent tree.',
      type: 'metalborn',
      stepsTotal: 3,
      stepsCompleted: 0,
      reward: 'Unlock Full Allomantic Power & Metal Talent Tree',
      completed: false,
    });
  }
  if (feruchemicalMetals.length > 0 && unlockFeru.length === 0) {
    goals.push({
      id: 'goal_construct_metalmind',
      title: 'Construct Your Metalmind',
      description:
        'Acquire or forge a pure metalmind tuned to your Identity so you can Store and Tap attributes.',
      type: 'metalborn',
      stepsTotal: 3,
      stepsCompleted: 0,
      reward: 'Unlock Full Feruchemical Metalmind & Metal Talent Tree',
      completed: false,
    });
  }
  goals.push({
    id: `goal_personal_${Date.now()}`,
    title: 'Follow Your Purpose',
    description: arch.purpose,
    type: 'personal',
    stepsTotal: 3,
    stepsCompleted: 0,
    reward: 'GM Story Reward or Reputation',
    completed: false,
  });

  const draft: Character = {
    ...base,
    level,
    era: arch.era,
    name: arch.name,
    concept: arch.subtitle,
    ancestryId: arch.ancestryId,
    kandraBlessing: arch.kandraBlessing,
    kandraDisguise:
      arch.ancestryId === 'kandra'
        ? {
            active: true,
            bodyName: 'Commoner Disguise',
            bodyStrength: 0,
            bodySpeed: 1,
            bodyAwareness: 1,
          }
        : undefined,
    culturalExpertises: [...arch.cultures],
    startingPathId: arch.startingPathId,
    metalbornPathId: arch.metalbornPathId ?? null,
    allomanticMetals,
    feruchemicalMetals,
    allomanticUnlockedMetals: unlockAllo,
    feruchemicalUnlockedMetals: unlockFeru,
    attributes: { ...arch.attributes },
    skills: mergedSkills,
    talents,
    startingKitId: arch.startingKitId,
    weapons: rawWeapons.map((w, i) => ({ ...w, id: `w_${i}_${Date.now()}` })),
    armor: (kit?.armor ?? []).map((a, i) => ({ ...a, id: `a_${i}_${Date.now()}` })),
    items: rawItems.map((it, i) => ({ ...it, id: `it_${i}_${Date.now()}` })),
    currency: {
      primary: kit?.boxings ?? 15,
      secondary: kit?.clips ?? 0,
    },
    purpose: arch.purpose,
    obstacle: arch.obstacle,
    goals,
    live: {
      ...base.live,
      allomancyState,
      feruchemyState,
    },
  };

  const stats = computeDerivedStats(draft);
  return {
    ...draft,
    live: {
      ...draft.live,
      currentHealth: stats.maxHealth,
      currentFocus: stats.maxFocus,
      currentInvestiture: stats.maxInvestiture,
    },
  };
}
