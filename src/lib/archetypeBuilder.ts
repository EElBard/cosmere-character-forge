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
import {
  RADIANT_ORDERS_MAP,
  STORMLIGHT_STARTING_KITS,
} from '@/rules/settings/stormlight';

export function buildCharacterFromArchetype(
  arch: QuickArchetypeDefinition,
  level = 1
): Character {
  const settingId = arch.settingId ?? 'mistborn';
  const base = createBlankCharacter(nanoid(12), settingId);
  const granted = getStartingPathGrantedSkills(arch.startingPathId);
  const mergedSkills: Record<string, number> = { ...granted };
  for (const [k, v] of Object.entries(arch.chosenSkills)) {
    mergedSkills[k] = (mergedSkills[k] ?? 0) + v;
  }

  const keyTalent = getStartingPathKeyTalent(arch.startingPathId);
  const talents = [keyTalent];
  if (arch.bonusTalentId && !talents.includes(arch.bonusTalentId)) {
    talents.push(arch.bonusTalentId);
  }
  if (arch.ancestryId === 'kandra') {
    talents.push('natural_form', 'kandra_disguise');
  }
  if (arch.ancestryId === 'koloss_blooded') {
    talents.push('koloss_stamina');
  }
  if (arch.ancestryId === 'singer') {
    if (!talents.includes('change_form')) talents.push('change_form');
  }
  if (arch.radiantOrderId && (arch.radiantIdeal ?? 0) >= 1) {
    const firstIdealId = `${arch.radiantOrderId}_first_ideal`;
    if (!talents.includes(firstIdealId)) talents.push(firstIdealId);
  }

  const kitPool =
    settingId === 'stormlight' ? STORMLIGHT_STARTING_KITS : MISTBORN_STARTING_KITS;
  const kit = kitPool.find((k) => k.id === arch.startingKitId);
  const isEra1 = arch.era === 'era1' || arch.era === 'war_of_reckoning';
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
  if (settingId === 'stormlight') {
    const orderDef = arch.radiantOrderId ? RADIANT_ORDERS_MAP[arch.radiantOrderId] : null;
    if (orderDef) {
      const idealSteps = kit?.advancesFirstIdealSteps ?? ((arch.radiantIdeal ?? 0) >= 1 ? 3 : 0);
      goals.push({
        id: 'goal_radiant_ideal',
        title:
          (arch.radiantIdeal ?? 0) >= 1
            ? `Swear the Second Ideal (${orderDef.name})`
            : `Speak the First Ideal (${orderDef.name})`,
        description:
          (arch.radiantIdeal ?? 0) >= 1
            ? orderDef.secondIdealPrompt
            : 'Life before Death, Strength before Weakness, Journey before Destination.',
        type: 'radiant',
        stepsTotal: 3,
        stepsCompleted: (arch.radiantIdeal ?? 0) >= 1 ? 0 : idealSteps,
        reward:
          (arch.radiantIdeal ?? 0) >= 1
            ? `Unlock ${orderDef.name} 2nd Ideal & Full Surge Mastery`
            : `Unlock ${orderDef.name} Surges (${orderDef.surges.join(' & ')})`,
        completed: false,
      });
    }
  } else {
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
  }

  goals.push({
    id: `goal_personal_${nanoid(6)}`,
    title: 'Follow Your Purpose',
    description: arch.purpose,
    type: 'personal',
    stepsTotal: 3,
    stepsCompleted: 0,
    reward: 'GM Story Reward or Reputation',
    completed: false,
  });

  const orderDef = arch.radiantOrderId ? RADIANT_ORDERS_MAP[arch.radiantOrderId] : null;
  const unlockedSurges = orderDef ? [...orderDef.surges] : [];

  const expertises = kit?.bonusExpertise
    ? [{ id: `exp_${nanoid(6)}`, name: kit.bonusExpertise, category: 'utility' as const }]
    : [];

  const draft: Character = {
    ...base,
    settingId,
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
    singerForm: arch.singerForm,
    knownSingerForms: arch.knownSingerForms,
    culturalExpertises: [...arch.cultures],
    startingPathId: arch.startingPathId,
    metalbornPathId: arch.metalbornPathId ?? null,
    allomanticMetals,
    feruchemicalMetals,
    allomanticUnlockedMetals: unlockAllo,
    feruchemicalUnlockedMetals: unlockFeru,
    radiantOrderId: arch.radiantOrderId ?? null,
    radiantIdeal: arch.radiantIdeal ?? 0,
    sprenName: arch.sprenName ?? '',
    sprenType: orderDef?.sprenType ?? '',
    unlockedSurges,
    shardblade: arch.shardblade,
    shardplate: arch.shardplate,
    fabrials:
      arch.bonusTalentId === 'sl_fabrial_craft'
        ? [
            {
              id: `fab_${nanoid(6)}`,
              name: 'Custom Spanreed Pair',
              fabrialType: 'conjoiner',
              effect: 'Mirror written notes across Roshar instantly.',
              charges: 5,
              maxCharges: 5,
            },
          ]
        : [],
    attributes: { ...arch.attributes },
    skills: mergedSkills,
    expertises,
    talents,
    startingKitId: arch.startingKitId,
    weapons: rawWeapons.map((w, i) => ({ ...w, id: `w_${i}_${nanoid(5)}` })),
    armor: (kit?.armor ?? []).map((a, i) => ({ ...a, id: `a_${i}_${nanoid(5)}` })),
    items: rawItems.map((it, i) => ({ ...it, id: `it_${i}_${nanoid(5)}` })),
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
      infusedSpheres: settingId === 'stormlight' ? Math.max(8, kit?.boxings ?? 10) : undefined,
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
