import {
  Attributes,
  AttributeKey,
  Character,
  DerivedStats,
  KandraBlessingId,
  LevelBudgets,
  MetalId,
  SingerFormId,
} from './types';
import { ALL_SKILLS_MAP } from './skills';

// ============================================================================
// Cosmere RPG Official Character Advancement Table (Levels 1–20)
// Matches Cosmere RPG Handbook Chapter 1 (Stormlight & Mistborn v1.02)
// ============================================================================

export interface LevelRow {
  level: number;
  tier: number;
  tierName: string;
  healthGainBase: number;
  addsStrengthToHealth: boolean; // Level 1, 6, 11, 16 (start of each Tier!)
  attributePointGain: number; // +1 at levels 3, 6, 9, 12, 15, 18
  skillRanksGain: number; // 4 at Lv 1 (plus starting path), +2 per level after
  maxSkillRank: number; // Tier + 1 (max 5)
  maxAttribute: number; // 3 at Lv 1–2, 4 at Lv 3–10, 5 at Lv 11+
  regularTalentGain: number; // 1 per level (starting path key at Lv 1)
  ancestryBonusTalent: boolean; // True at levels 1 (Human), 6, 11, 16
}

export const TIER_NAMES: Record<number, string> = {
  1: 'Tier 1 — Street & Crew (Local Heroes)',
  2: 'Tier 2 — City & Faction (Regional Legends)',
  3: 'Tier 3 — Realm & Conspiracy (Scadrial Champions)',
  4: 'Tier 4 — Shards & Cataclysm (Cosmere Icons)',
  5: 'Tier 5 — Mythic Ascension',
};

export function getTierForLevel(level: number): number {
  const lv = Math.max(1, Math.min(20, Math.floor(level)));
  if (lv <= 5) return 1;
  if (lv <= 10) return 2;
  if (lv <= 15) return 3;
  return 4;
}

export const ADVANCEMENT_TABLE: LevelRow[] = Array.from({ length: 20 }, (_, i) => {
  const level = i + 1;
  const tier = getTierForLevel(level);
  const addsStrengthToHealth = level === 1 || level === 6 || level === 11 || level === 16;
  const healthGainBase =
    level === 1 ? 10 : tier === 1 ? 5 : tier === 2 ? 4 : tier === 3 ? 3 : 2;
  const attributePointGain =
    level === 3 || level === 6 || level === 9 || level === 12 || level === 15 || level === 18
      ? 1
      : 0;
  const maxSkillRank = Math.min(5, tier + 1);
  const maxAttribute = level <= 2 ? 3 : level <= 10 ? 4 : 5;
  const ancestryBonusTalent = level === 6 || level === 11 || level === 16;

  return {
    level,
    tier,
    tierName: TIER_NAMES[tier],
    healthGainBase,
    addsStrengthToHealth,
    attributePointGain,
    skillRanksGain: level === 1 ? 4 : 2,
    maxSkillRank,
    maxAttribute,
    regularTalentGain: 1,
    ancestryBonusTalent,
  };
});

// ============================================================================
// Kandra Blessings (Mistborn Handbook Chapter 2)
// ============================================================================

export const KANDRA_BLESSINGS: Record<
  KandraBlessingId,
  {
    id: KandraBlessingId;
    name: string;
    shortBenefit: string;
    description: string;
    attributeBonus: Partial<Attributes>;
    maxBonus: Partial<Attributes>;
    deflectBonus: number;
  }
> = {
  awareness: {
    id: 'awareness',
    name: 'Blessing of Awareness',
    shortBenefit: 'Awareness +2 (and max Awareness +2)',
    description:
      'Sharpens your senses and perception far beyond normal mortal limits — ideal for investigators, scouts, and infiltrators.',
    attributeBonus: { awareness: 2 },
    maxBonus: { awareness: 2 },
    deflectBonus: 0,
  },
  potency: {
    id: 'potency',
    name: 'Blessing of Potency',
    shortBenefit: 'Strength +1, Speed +1 (both maxes +1)',
    description:
      'Grants explosive muscular power and speed, empowering combat-ready bodies and athletic forms.',
    attributeBonus: { strength: 1, speed: 1 },
    maxBonus: { strength: 1, speed: 1 },
    deflectBonus: 0,
  },
  presence: {
    id: 'presence',
    name: 'Blessing of Presence',
    shortBenefit: 'Intellect +1, Presence +1 (both maxes +1)',
    description:
      'Hones social command, memory, and mimicry — favored by spies infiltrating high society.',
    attributeBonus: { intellect: 1, presence: 1 },
    maxBonus: { intellect: 1, presence: 1 },
    deflectBonus: 0,
  },
  stability: {
    id: 'stability',
    name: 'Blessing of Stability',
    shortBenefit: 'Willpower +2 (and max Willpower +2)',
    description:
      'Anchors your mind and spirit against manipulation, torture, and Emotional Allomancy.',
    attributeBonus: { willpower: 2 },
    maxBonus: { willpower: 2 },
    deflectBonus: 0,
  },
  fortitude: {
    id: 'fortitude',
    name: 'Blessing of Fortitude',
    shortBenefit: 'Deflect +1 (reduces impact/physical harm while disguised)',
    description:
      'Dense, resilient musculature shrugs off blows and bullets that would drop a human.',
    attributeBonus: {},
    maxBonus: {},
    deflectBonus: 1,
  },
};

// ============================================================================
// Singer Forms (Stormlight Handbook Chapter 2)
// ============================================================================

export interface SingerFormDefinition {
  id: SingerFormId;
  name: string;
  group: 'base' | 'resolve' | 'finesse' | 'wisdom' | 'unity' | 'power';
  spren: string;
  shortBenefit: string;
  description: string;
  attributeBonus: Partial<Attributes>;
  carapaceDeflect: number;
  grantsInvestiture?: boolean;
  specialAction?: string;
}

export const SINGER_FORMS: Record<SingerFormId, SingerFormDefinition> = {
  dullform: {
    id: 'dullform',
    name: 'Dullform',
    group: 'base',
    spren: 'No specialized spren',
    shortBenefit: 'Baseline unobtrusive form — blend easily into human crowds.',
    description:
      'The unbonded baseline form of Singers. Quiet, unassuming, and free of spren-driven passions.',
    attributeBonus: {},
    carapaceDeflect: 0,
  },
  mateform: {
    id: 'mateform',
    name: 'Mateform',
    group: 'base',
    spren: 'Lifespren',
    shortBenefit: 'Presence +1; warm empathy & social rapport.',
    description:
      'Joyful, passionate form dedicated to community, bonding, and family.',
    attributeBonus: { presence: 1 },
    carapaceDeflect: 0,
  },
  workform: {
    id: 'workform',
    name: 'Workform',
    group: 'resolve',
    spren: 'Gravitationspren',
    shortBenefit: 'Willpower +1; ignore Exhausted penalties; pass unnoticed as parshman.',
    description:
      'Rugged laborer form with modest carapace ridges, tireless endurance, and quiet determination.',
    attributeBonus: { willpower: 1 },
    carapaceDeflect: 0,
  },
  warform: {
    id: 'warform',
    name: 'Warform',
    group: 'resolve',
    spren: 'Painspren',
    shortBenefit: 'Strength +1, Carapace Deflect 1, effortless chasm jumps up to Movement Rate.',
    description:
      'Armored red-and-black carapace built for battle on the Shattered Plains — leaping chasms without needing an Athletics test.',
    attributeBonus: { strength: 1 },
    carapaceDeflect: 1,
  },
  nimbleform: {
    id: 'nimbleform',
    name: 'Nimbleform',
    group: 'finesse',
    spren: 'Windspren',
    shortBenefit: 'Speed +1; agile reflexes & advantage on Acrobatics/Stealth setups.',
    description:
      'Slender, quick-footed form attuned to nimble maneuvers, scouting, and swift escapes.',
    attributeBonus: { speed: 1 },
    carapaceDeflect: 0,
  },
  artform: {
    id: 'artform',
    name: 'Artform',
    group: 'finesse',
    spren: 'Creationspren',
    shortBenefit: 'Awareness +1; heightened artistry, Crafting & performance sensitivity.',
    description:
      'Graceful, expressive form tuned to music, stonework, painting, and fine craftsmanship.',
    attributeBonus: { awareness: 1 },
    carapaceDeflect: 0,
  },
  mediationform: {
    id: 'mediationform',
    name: 'Mediationform',
    group: 'wisdom',
    spren: 'Logic / Gloryspren',
    shortBenefit: 'Presence +1; calm hostility and read hidden intentions.',
    description:
      'Diplomatic Listener form prized for settling disputes and navigating tense councils.',
    attributeBonus: { presence: 1 },
    carapaceDeflect: 0,
  },
  scholarform: {
    id: 'scholarform',
    name: 'Scholarform',
    group: 'wisdom',
    spren: 'Logicspren',
    shortBenefit: 'Intellect +1; sharp recall and study of Lore & Fabrials.',
    description:
      'Analytical form granting razor-focused study, deduction, and scholarly curiosity.',
    attributeBonus: { intellect: 1 },
    carapaceDeflect: 0,
  },
  envoyform: {
    id: 'envoyform',
    name: 'Envoyform',
    group: 'unity',
    spren: 'Connection spren (Regal)',
    shortBenefit: 'Intellect +1, Presence +1; natively understand & speak every Rosharan language.',
    description:
      'A specialized Regal form of diplomacy and Connection that bridges cultures across Roshar.',
    attributeBonus: { intellect: 1, presence: 1 },
    carapaceDeflect: 0,
  },
  direform: {
    id: 'direform',
    name: 'Direform',
    group: 'power',
    spren: 'Voidspren (Form of Power)',
    shortBenefit: 'Strength +2, Heavy Carapace Deflect 2; towering armored juggernaut.',
    description:
      'A Form of Power encased in massive bony plating, shrugging off arrows and crushing lines.',
    attributeBonus: { strength: 2 },
    carapaceDeflect: 2,
    grantsInvestiture: true,
  },
  stormform: {
    id: 'stormform',
    name: 'Stormform',
    group: 'power',
    spren: 'Stormspren (Form of Power)',
    shortBenefit: 'Strength +1, Speed +1, Carapace Deflect 1; unleash 2d8 energy lightning (60 ft., Discipline).',
    description:
      'Crackling with red lightning from the Everstorm! Spend 1 Focus for a ranged Discipline attack (60 ft., 2d8 energy — scales to 2d10 at Rank 4 and 2d12 at Rank 5) that leaves targets Disoriented.',
    attributeBonus: { strength: 1, speed: 1 },
    carapaceDeflect: 1,
    grantsInvestiture: true,
    specialAction: 'Unleash Lightning (▶, 1 Focus): Ranged Discipline attack (60 ft.) dealing 2d8 energy damage + Disoriented.',
  },
  nightform: {
    id: 'nightform',
    name: 'Nightform',
    group: 'power',
    spren: 'Voidspren (Form of Power)',
    shortBenefit: 'Intellect +1, Awareness +1; prophetic glimpses & Plot Die insight.',
    description:
      'A rare prophetic Form of Power attuned to shadows, hidden truths, and glimpses of possible futures.',
    attributeBonus: { intellect: 1, awareness: 1 },
    carapaceDeflect: 0,
    grantsInvestiture: true,
  },
};

// ============================================================================
// Derived Attribute Lookup Tables (Verified against Official Cosmere RPG Rules)
// ============================================================================

export function getLiftingAndCarrying(strength: number): {
  lifting: string;
  carrying: string;
} {
  if (strength <= 0) return { lifting: '100 lb.', carrying: '50 lb.' };
  if (strength <= 2) return { lifting: '200 lb.', carrying: '100 lb.' };
  if (strength <= 4) return { lifting: '500 lb.', carrying: '250 lb.' };
  if (strength <= 6) return { lifting: '1,000 lb.', carrying: '500 lb.' };
  if (strength <= 8) return { lifting: '5,000 lb.', carrying: '2,500 lb.' };
  return { lifting: '10,000 lb.', carrying: '5,000 lb.' };
}

export function getMovementRate(speed: number): number {
  if (speed <= 0) return 20;
  if (speed <= 2) return 25;
  if (speed <= 4) return 30;
  if (speed <= 6) return 40;
  if (speed <= 8) return 60;
  return 80;
}

export function getRecoveryDie(willpower: number): string {
  if (willpower <= 0) return '1d4';
  if (willpower <= 2) return '1d6';
  if (willpower <= 4) return '1d8';
  if (willpower <= 6) return '1d10';
  if (willpower <= 8) return '1d12';
  return '1d20';
}

export function getSensesRange(awareness: number): string {
  if (awareness <= 0) return '5 ft.';
  if (awareness <= 2) return '10 ft.';
  if (awareness <= 4) return '20 ft.';
  if (awareness <= 6) return '50 ft.';
  if (awareness <= 8) return '100 ft.';
  return 'Unaffected';
}

export function getUnarmedDamage(strength: number): string {
  if (strength <= 2) return '1 impact';
  if (strength <= 4) return '1d4 impact';
  if (strength <= 6) return '1d8 impact';
  if (strength <= 8) return '2d6 impact';
  return '2d10 impact';
}

export function getMetallicArtRange(skillRank: number): number {
  if (skillRank <= 1) return 25;
  if (skillRank === 2) return 40;
  if (skillRank === 3) return 60;
  if (skillRank === 4) return 100;
  return 150;
}

// ============================================================================
// Level Budgets & Effective Stat Calculation
// ============================================================================

export function getLevelBudgets(
  level: number,
  ancestryId: string,
  intellectScore: number
): LevelBudgets {
  const clamped = Math.max(1, Math.min(20, Math.floor(level)));
  const row = ADVANCEMENT_TABLE[clamped - 1];
  const baseAttr = ancestryId === 'kandra' ? 6 : 12;
  const gainedAttr = ADVANCEMENT_TABLE.slice(0, clamped).reduce(
    (sum, r) => sum + r.attributePointGain,
    0
  );

  // Ancestry bonus talents:
  // Humans get 1 free heroic talent at Level 1 PLUS bonus talents at 6, 11, 16.
  // Kandra & Koloss-Blooded receive mandatory ancestry features at Lv 1,
  // and receive ancestry bonus talents at Levels 6, 11, 16!
  const tierBonusCount = ADVANCEMENT_TABLE.slice(0, clamped).filter(
    (r) => r.ancestryBonusTalent
  ).length;
  const ancestryBonusTalentsTotal =
    (ancestryId === 'human' ? 1 : 0) + tierBonusCount;

  const skillRanksFromLeveling = (clamped - 1) * 2;

  return {
    level: clamped,
    tier: row.tier,
    attributePointsTotal: baseAttr + gainedAttr,
    maxAttribute: row.maxAttribute,
    skillRanksFreeFromCreation: 4,
    skillRanksFromLeveling,
    totalChosenSkillRanks: 4 + skillRanksFromLeveling,
    maxSkillRank: row.maxSkillRank,
    regularTalentsTotal: clamped, // 1 Key Talent at Lv1 + 1 regular talent per level after
    ancestryBonusTalentsTotal,
    extraExpertisesFromIntellect: Math.max(0, intellectScore),
  };
}

export function getEffectiveAttributes(character: Character): {
  effective: Attributes;
  caps: Attributes;
} {
  const row = ADVANCEMENT_TABLE[Math.max(0, Math.min(19, character.level - 1))];
  const baseCap = row.maxAttribute;

  const caps: Attributes = {
    strength: baseCap,
    speed: baseCap,
    intellect: baseCap,
    willpower: baseCap,
    awareness: baseCap,
    presence: baseCap,
  };

  if (character.ancestryId === 'koloss_blooded') {
    caps.strength += 1;
  }

  // Start with assigned base attributes
  const effective: Attributes = { ...character.attributes };

  // Apply Kandra Disguise body swap (replaces STR, SPD, AWA while disguised)
  if (character.ancestryId === 'kandra' && character.kandraDisguise?.active) {
    effective.strength = character.kandraDisguise.bodyStrength;
    effective.speed = character.kandraDisguise.bodySpeed;
    effective.awareness = character.kandraDisguise.bodyAwareness;
  }

  // Apply Kandra Blessing bonuses & cap raises
  if (character.ancestryId === 'kandra' && character.kandraBlessing) {
    const blessing = KANDRA_BLESSINGS[character.kandraBlessing];
    if (blessing) {
      (Object.keys(blessing.attributeBonus) as AttributeKey[]).forEach((k) => {
        effective[k] += blessing.attributeBonus[k] ?? 0;
      });
      (Object.keys(blessing.maxBonus) as AttributeKey[]).forEach((k) => {
        caps[k] += blessing.maxBonus[k] ?? 0;
      });
    }
  }

  // Apply Singer Form active attribute bonuses (Stormlight Archive)
  if (character.ancestryId === 'singer' && character.singerForm) {
    const form = SINGER_FORMS[character.singerForm];
    if (form) {
      (Object.keys(form.attributeBonus) as AttributeKey[]).forEach((k) => {
        effective[k] += form.attributeBonus[k] ?? 0;
      });
    }
  }

  // Apply equipped Shardplate (+2 Strength & +2 Speed!)
  if (character.shardplate?.owned && character.shardplate?.equipped) {
    effective.strength += 2;
    effective.speed += 2;
  }

  return { effective, caps };
}

export function calculateMaxHealth(level: number, strength: number, talents: string[]): number {
  const clamped = Math.max(1, Math.min(20, Math.floor(level)));
  let total = 0;
  for (let i = 0; i < clamped; i++) {
    const row = ADVANCEMENT_TABLE[i];
    total += row.healthGainBase;
    if (row.addsStrengthToHealth) {
      total += strength;
    }
  }
  // Koloss Stamina or Resilient-style talent bonuses
  if (talents.includes('koloss_stamina')) {
    total += getTierForLevel(clamped) * 2;
  }
  if (talents.includes('hardy_constitution')) {
    total += clamped;
  }
  return total;
}

export function computeDerivedStats(character: Character): DerivedStats {
  const clampedLevel = Math.max(1, Math.min(20, Math.floor(character.level)));
  const tier = getTierForLevel(clampedLevel);
  const { effective, caps } = getEffectiveAttributes(character);

  // Condition adjustments (Enhanced/Diminished affect movement/lifting/skills, not max pools/defenses)
  const effectiveWithConditions: Attributes = { ...effective };
  for (const cond of character.live.conditions) {
    if (cond.id === 'enhanced' && cond.targetAttribute && cond.value) {
      effectiveWithConditions[cond.targetAttribute] += cond.value;
    }
    if (cond.id === 'diminished' && cond.targetAttribute && cond.value) {
      effectiveWithConditions[cond.targetAttribute] = Math.max(
        0,
        effectiveWithConditions[cond.targetAttribute] - cond.value
      );
    }
  }

  // Max Health uses base Strength (Shardplate grants temp combat might, not permanent max HP inflation)
  const baseStrForHp =
    character.shardplate?.owned && character.shardplate?.equipped
      ? Math.max(0, effective.strength - 2)
      : effective.strength;

  const maxHealth = calculateMaxHealth(
    clampedLevel,
    baseStrForHp,
    character.talents
  );
  const maxFocus =
    2 +
    effective.willpower +
    (character.talents.includes('iron_will') ? 2 : 0) +
    (character.talents.includes('deep_reserves') ? tier : 0);

  const hasAllomancy =
    character.metalbornPathId === 'misting' ||
    character.metalbornPathId === 'mistborn' ||
    character.metalbornPathId === 'twinborn' ||
    character.talents.includes('misting_snap') ||
    character.talents.includes('mistborn_snap') ||
    character.talents.includes('twinborn_heritage') ||
    character.hemalurgicSpikes.length > 0;

  const hasFeruchemy =
    character.metalbornPathId === 'ferring' ||
    character.metalbornPathId === 'feruchemist' ||
    character.metalbornPathId === 'twinborn' ||
    character.talents.includes('ferring_heritage') ||
    character.talents.includes('feruchemist_heritage') ||
    character.talents.includes('twinborn_heritage');

  const hasRadiantInvestiture =
    Boolean(character.radiantOrderId && (character.radiantIdeal ?? 0) >= 1) ||
    (character.unlockedSurges?.length ?? 0) > 0 ||
    character.talents.some((t) => t.endsWith('_first_ideal'));

  const hasSingerPowerForm =
    character.ancestryId === 'singer' &&
    Boolean(character.singerForm && SINGER_FORMS[character.singerForm]?.grantsInvestiture);

  const hasInvestiture =
    hasAllomancy || hasFeruchemy || hasRadiantInvestiture || hasSingerPowerForm;
  const maxInvestiture = hasInvestiture
    ? 2 +
      Math.max(effective.awareness, effective.presence) +
      (character.talents.includes('expanded_reserves') ? 2 : 0) +
      ((character.radiantIdeal ?? 0) >= 5 ? 2 : 0)
    : 0;

  // Defenses: 10 + Pair of Realmatic Attributes
  const physicalDefense = 10 + effective.strength + effective.speed;
  const cognitiveDefense = 10 + effective.intellect + effective.willpower;
  const spiritualDefense = 10 + effective.awareness + effective.presence;

  // Deflect: highest of equipped armor / Singer carapace / Shardplate (5) + Kandra Fortitude + Pewter
  const armorDeflect = character.armor
    .filter((a) => a.equipped)
    .reduce((max, a) => Math.max(max, a.deflect), 0);
  const singerCarapace =
    character.ancestryId === 'singer' && character.singerForm
      ? SINGER_FORMS[character.singerForm]?.carapaceDeflect ?? 0
      : 0;
  const plateDeflect =
    character.shardplate?.owned && character.shardplate?.equipped ? 5 : 0;
  const baseBodyOrArmorDeflect = Math.max(armorDeflect, singerCarapace, plateDeflect);
  const kandraDeflect =
    character.ancestryId === 'kandra' &&
    character.kandraBlessing === 'fortitude' &&
    character.kandraDisguise?.active
      ? 1
      : 0;
  const pewterBurning = character.live.allomancyState?.pewter?.burning ? 1 : 0;
  const deflect = baseBodyOrArmorDeflect + kandraDeflect + pewterBurning;

  const { lifting, carrying } = getLiftingAndCarrying(
    effectiveWithConditions.strength
  );
  let movementRate = getMovementRate(effectiveWithConditions.speed);
  if (character.talents.includes('surefooted')) {
    movementRate += 10;
  }
  if (character.live.conditions.some((c) => c.id === 'immobilized' || c.id === 'restrained')) {
    movementRate = 0;
  } else if (character.live.conditions.some((c) => c.id === 'slowed' || c.id === 'prone')) {
    movementRate = Math.floor(movementRate / 2);
  }

  const recoveryDie = getRecoveryDie(effectiveWithConditions.willpower);
  const sensesRange = getSensesRange(effectiveWithConditions.awareness);
  const unarmedDamage = getUnarmedDamage(effectiveWithConditions.strength);

  const allomancyRank = character.skills.allomancy ?? 0;
  const feruchemyRank = character.skills.feruchemy ?? 0;
  const highestMetalRank = Math.max(allomancyRank, feruchemyRank, 1);

  const metallicArtLimit = Math.max(2, tier + 1);
  const metallicArtRange = getMetallicArtRange(highestMetalRank);

  // Compounding & Alloyed Resonance detection for Twinborn!
  const compoundMetals: MetalId[] = character.allomanticMetals.filter((m) =>
    character.feruchemicalMetals.includes(m)
  );
  const isCompounderEligible =
    character.metalbornPathId === 'twinborn' && compoundMetals.length > 0;
  const isAlloyedResonanceEligible =
    character.metalbornPathId === 'twinborn' &&
    character.allomanticMetals.length > 0 &&
    character.feruchemicalMetals.length > 0 &&
    compoundMetals.length === 0;

  return {
    tier,
    tierName: TIER_NAMES[tier],
    effectiveAttributes: effective,
    attributeCaps: caps,
    maxSkillRank: Math.min(5, tier + 1),
    maxHealth,
    maxFocus,
    maxInvestiture,
    hasInvestiture,
    physicalDefense,
    cognitiveDefense,
    spiritualDefense,
    deflect,
    liftingCapacity: lifting,
    carryingCapacity: carrying,
    movementRate,
    recoveryDie,
    sensesRange,
    unarmedDamage,
    metallicArtLimit,
    metallicArtRange,
    isCompounderEligible,
    compoundMetals,
    isAlloyedResonanceEligible,
  };
}

export function getSkillModifier(
  character: Character,
  skillId: string,
  derived?: DerivedStats
): { rank: number; attrBonus: number; eruditionBonus: number; total: number } {
  const stats = derived ?? computeDerivedStats(character);
  const skillDef = ALL_SKILLS_MAP[skillId];
  const rank = character.skills[skillId] ?? 0;
  const eruditionBonus = character.eruditionSkills?.includes(skillId) ? 1 : 0;
  const attrKey = skillDef?.attribute ?? 'intellect';
  let attrBonus = stats.effectiveAttributes[attrKey] ?? 0;

  // Apply Enhanced/Diminished live condition modifiers
  for (const cond of character.live.conditions) {
    if (cond.id === 'enhanced' && cond.targetAttribute === attrKey && cond.value) {
      attrBonus += cond.value;
    }
    if (cond.id === 'diminished' && cond.targetAttribute === attrKey && cond.value) {
      attrBonus = Math.max(0, attrBonus - cond.value);
    }
  }

  return {
    rank,
    attrBonus,
    eruditionBonus,
    total: rank + eruditionBonus + attrBonus,
  };
}

export function getStartingPathGrantedSkills(
  startingPathId: string
): Record<string, number> {
  switch (startingPathId) {
    case 'agent':
      return { insight: 1 };
    case 'envoy':
      return { discipline: 1 };
    case 'hunter':
      return { perception: 1 };
    case 'leader':
      return { leadership: 1 };
    case 'scholar':
      return { lore: 1 };
    case 'warrior':
      return { athletics: 1 };
    case 'misting':
      return { allomancy: 2 };
    case 'mistborn':
      return { allomancy: 2 };
    case 'ferring':
      return { feruchemy: 2 };
    case 'feruchemist':
      return { feruchemy: 2 };
    case 'twinborn':
      return { discipline: 1, allomancy: 1, feruchemy: 1 };
    default:
      return {};
  }
}

export function getStartingPathKeyTalent(startingPathId: string): string {
  switch (startingPathId) {
    case 'agent':
      return 'opportunist';
    case 'envoy':
      return 'rousing_presence';
    case 'hunter':
      return 'seek_quarry';
    case 'leader':
      return 'decisive_command';
    case 'scholar':
      return 'erudition';
    case 'warrior':
      return 'vigilant_stance';
    case 'misting':
      return 'misting_snap';
    case 'mistborn':
      return 'mistborn_snap';
    case 'ferring':
      return 'ferring_heritage';
    case 'feruchemist':
      return 'feruchemist_heritage';
    case 'twinborn':
      return 'twinborn_heritage';
    default:
      return 'opportunist';
  }
}

export function getLevelUpDiff(character: Character): {
  nextLevel: number;
  nextTier: number;
  isTierUp: boolean;
  healthGain: number;
  attributePointGain: number;
  skillRanksGain: number;
  newMaxSkillRank: number;
  newMaxAttribute: number;
  regularTalentsGain: number;
  ancestryBonusTalentGain: number;
} {
  const nextLevel = Math.min(20, character.level + 1);
  const currRow = ADVANCEMENT_TABLE[Math.max(0, Math.min(19, character.level - 1))];
  const nextRow = ADVANCEMENT_TABLE[nextLevel - 1];
  const { effective } = getEffectiveAttributes(character);

  const healthGain =
    nextRow.healthGainBase + (nextRow.addsStrengthToHealth ? effective.strength : 0);

  return {
    nextLevel,
    nextTier: nextRow.tier,
    isTierUp: nextRow.tier > currRow.tier,
    healthGain,
    attributePointGain: nextRow.attributePointGain,
    skillRanksGain: nextRow.skillRanksGain,
    newMaxSkillRank: nextRow.maxSkillRank,
    newMaxAttribute: nextRow.maxAttribute,
    regularTalentsGain: nextRow.regularTalentGain,
    ancestryBonusTalentGain: nextRow.ancestryBonusTalent ? 1 : 0,
  };
}

export function createBlankCharacter(
  id: string,
  settingId: 'mistborn' | 'stormlight' = 'mistborn'
): Character {
  const now = new Date().toISOString();

  if (settingId === 'stormlight') {
    return {
      id,
      version: 1,
      settingId: 'stormlight',
      era: 'war_of_reckoning',
      createdAt: now,
      updatedAt: now,
      name: '',
      playerName: '',
      pronouns: '',
      concept: '',
      level: 1,
      ancestryId: 'human',
      culturalExpertises: [],
      startingPathId: 'warrior',
      metalbornPathId: null,
      allomanticMetals: [],
      feruchemicalMetals: [],
      allomanticUnlockedMetals: [],
      feruchemicalUnlockedMetals: [],
      powerDiscoveryMethod: 'none',
      radiantOrderId: null,
      radiantIdeal: 0,
      sprenName: '',
      sprenType: '',
      enlightenedSpren: false,
      unlockedSurges: [],
      fabrials: [],
      attributes: {
        strength: 2,
        speed: 2,
        intellect: 2,
        willpower: 2,
        awareness: 2,
        presence: 2,
      },
      skills: {
        athletics: 1,
      },
      eruditionSkills: [],
      expertises: [],
      talents: ['vigilant_stance'],
      weapons: [],
      armor: [],
      items: [],
      currency: {
        primary: 15, // Marks
        secondary: 0, // Chips
      },
      hemalurgicSpikes: [],
      medallions: [],
      purpose: '',
      obstacle: '',
      goals: [
        {
          id: 'goal_first_ideal',
          title: 'Speak the First Ideal',
          description:
            'Prove yourself worthy of a Nahel spren bond by living out Life before Death, Strength before Weakness, Journey before Destination.',
          type: 'radiant',
          stepsTotal: 3,
          stepsCompleted: 0,
          reward: 'Unlock Radiant Path, Breathe Stormlight, & Order Surges',
          completed: false,
        },
      ],
      appearance: '',
      personality: '',
      backstory: '',
      connections: '',
      sessionNotes: '',
      live: {
        currentHealth: 12,
        tempHealth: 0,
        currentFocus: 4,
        currentInvestiture: 0,
        turnType: 'none',
        actionsRemaining: 0,
        reactionAvailable: true,
        conditions: [],
        injuries: [],
        allomancyState: {},
        feruchemyState: {},
        infusedSpheres: 10,
        stormlightActive: false,
      },
      advancementLog: [],
    };
  }

  return {
    id,
    version: 1,
    settingId: 'mistborn',
    era: 'era2',
    createdAt: now,
    updatedAt: now,
    name: '',
    playerName: '',
    pronouns: '',
    concept: '',
    level: 1,
    ancestryId: 'human',
    culturalExpertises: [],
    startingPathId: 'misting',
    metalbornPathId: 'misting',
    allomanticMetals: ['steel'],
    feruchemicalMetals: [],
    allomanticUnlockedMetals: [],
    feruchemicalUnlockedMetals: [],
    powerDiscoveryMethod: 'chosen',
    attributes: {
      strength: 2,
      speed: 2,
      intellect: 2,
      willpower: 2,
      awareness: 2,
      presence: 2,
    },
    skills: {
      allomancy: 2,
    },
    eruditionSkills: [],
    expertises: [],
    talents: ['misting_snap'],
    weapons: [],
    armor: [],
    items: [],
    currency: {
      primary: 15,
      secondary: 0,
    },
    hemalurgicSpikes: [],
    medallions: [],
    purpose: '',
    obstacle: '',
    goals: [
      {
        id: 'goal_train_power',
        title: 'Train Your Power',
        description:
          'Practice burning your metal under pressure to unlock its Full Power and talent tree.',
        type: 'metalborn',
        stepsTotal: 3,
        stepsCompleted: 0,
        reward: 'Unlock Full Allomantic Power & Metal Talent Tree',
        completed: false,
      },
    ],
    appearance: '',
    personality: '',
    backstory: '',
    connections: '',
    sessionNotes: '',
    live: {
      currentHealth: 12,
      tempHealth: 0,
      currentFocus: 4,
      currentInvestiture: 4,
      turnType: 'none',
      actionsRemaining: 0,
      reactionAvailable: true,
      conditions: [],
      injuries: [],
      allomancyState: {
        steel: {
          metal: 'steel',
          unlocked: false,
          vials: 4,
          burning: false,
          flaring: false,
          roundsRemaining: 0,
        },
      },
      feruchemyState: {},
    },
    advancementLog: [],
  };
}
