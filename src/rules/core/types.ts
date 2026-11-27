// ============================================================================
// Cosmere RPG — Core Setting-Agnostic Types
// Architected for Mistborn (Scadrial) today and extensible to Stormlight
// (Roshar) and future Cosmere worlds.
// ============================================================================

export type Realm = 'physical' | 'cognitive' | 'spiritual';

export type AttributeKey =
  | 'strength'
  | 'speed'
  | 'intellect'
  | 'willpower'
  | 'awareness'
  | 'presence';

export type Attributes = Record<AttributeKey, number>;

export type CoreSkillId =
  // Physical (STR / SPD)
  | 'agility'
  | 'athletics'
  | 'heavy_weaponry'
  | 'light_weaponry'
  | 'stealth'
  | 'thievery'
  // Cognitive (INT / WIL)
  | 'crafting'
  | 'deduction'
  | 'discipline'
  | 'intimidation'
  | 'lore'
  | 'medicine'
  // Spiritual (AWA / PRE)
  | 'deception'
  | 'insight'
  | 'leadership'
  | 'perception'
  | 'persuasion'
  | 'survival';

export type InvestedSkillId = 'allomancy' | 'feruchemy' | string;

export type SkillId = CoreSkillId | InvestedSkillId;

export type ActionCost =
  | '1'        // ▶ One Action
  | '2'        // ▶▶ Two Actions
  | '3'        // ▶▶▶ Three Actions
  | 'free'     // ▷ Free Action
  | 'reaction' // ⚡ Reaction
  | 'passive'  // ★ Always Active / Special
  | 'special'; // Special / Downtime

export type MistbornEra = 'era1' | 'era2' | 'custom';

export type MetalQuadrant = 'physical' | 'mental' | 'enhancement' | 'temporal';

export type MetalId =
  | 'iron'
  | 'steel'
  | 'tin'
  | 'pewter'
  | 'zinc'
  | 'brass'
  | 'copper'
  | 'bronze'
  | 'chromium'
  | 'nicrosil'
  | 'aluminum'
  | 'duralumin'
  | 'cadmium'
  | 'bendalloy'
  | 'gold'
  | 'electrum'
  | 'atium';

export type KandraBlessingId =
  | 'awareness'
  | 'potency'
  | 'presence'
  | 'stability'
  | 'fortitude';

export interface CharacterExpertise {
  id: string;
  name: string;
  category: 'cultural' | 'weapon' | 'armor' | 'utility' | 'specialty';
  notes?: string;
}

export interface CharacterWeapon {
  id: string;
  name: string;
  skill: 'light_weaponry' | 'heavy_weaponry' | 'athletics' | 'allomancy';
  damageDie: string; // e.g. '1d6', '1d8', '2d6'
  damageType: 'keen' | 'impact' | 'energy' | 'vital';
  range: string; // e.g. 'Melee', '30/120 ft.'
  traits: string[];
  expertTrait?: string;
  ammo?: number;
  maxAmmo?: number;
  equipped: boolean;
  era?: MistbornEra[];
  notes?: string;
}

export interface CharacterArmor {
  id: string;
  name: string;
  deflect: number;
  traits: string[];
  expertTrait?: string;
  equipped: boolean;
  notes?: string;
}

export interface CharacterItem {
  id: string;
  name: string;
  quantity: number;
  category: 'gear' | 'vial' | 'metalmind' | 'medallion' | 'spike' | 'consumable';
  description?: string;
  metal?: MetalId;
  charges?: number;
  maxCharges?: number;
}

export interface CharacterGoal {
  id: string;
  title: string;
  description: string;
  type: 'personal' | 'metalborn' | 'organization' | 'story';
  stepsTotal: number;
  stepsCompleted: number;
  reward?: string;
  completed: boolean;
}

export interface MetalmindTracker {
  metal: MetalId;
  form: string; // e.g., "Pewter Armband", "Iron Ring"
  charges: number;
  maxCharges: number;
  state: 'idle' | 'storing' | 'tapping';
  intensity: number; // 1+ charges being tapped/stored
}

export interface AllomancyTracker {
  metal: MetalId;
  unlocked: boolean; // false = Nascent, true = Full Power unlocked via Goal
  vials: number;
  burning: boolean;
  flaring: boolean;
  roundsRemaining: number;
}

export interface HemalurgicSpike {
  id: string;
  metal: MetalId;
  bindPoint: string;
  grantedPower: string;
  notes?: string;
}

export interface FeruchemicalMedallion {
  id: string;
  name: string;
  metals: MetalId[];
  charges: number;
  maxCharges: number;
  notes?: string;
}

export interface KandraDisguise {
  active: boolean;
  bodyName: string; // e.g. "Commoner Disguise" or "Elendel Detective"
  bodyStrength: number;
  bodySpeed: number;
  bodyAwareness: number;
  notes?: string;
}

export interface ActiveCondition {
  id: string;
  name: string;
  value?: number; // e.g. Exhausted [-1], Enhanced [+2]
  targetAttribute?: AttributeKey;
  notes?: string;
}

export interface CharacterInjury {
  id: string;
  name: string;
  severity: 'flesh_wound' | 'shallow' | 'vicious' | 'permanent';
  effect: string;
  healed: boolean;
}

export interface AdvancementEntry {
  level: number;
  timestamp: string;
  healthGained: number;
  attributeIncreased?: AttributeKey;
  skillsIncreased: { skill: SkillId; amount: number }[];
  talentsGained: string[];
  notes?: string;
}

export interface Character {
  id: string;
  version: number;
  settingId: string; // 'mistborn' (extensible to 'stormlight', etc.)
  era: MistbornEra;
  createdAt: string;
  updatedAt: string;

  // Identity
  name: string;
  playerName: string;
  pronouns: string;
  concept: string;
  level: number;

  // Origins
  ancestryId: string; // 'human' | 'kandra' | 'koloss_blooded'
  kandraBlessing?: KandraBlessingId;
  kandraDisguise?: KandraDisguise;
  culturalExpertises: string[];

  // Paths & Powers
  startingPathId: string; // Heroic path id OR Metalborn path id
  metalbornPathId?: 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn' | null;
  allomanticMetals: MetalId[]; // Selected / unlocked metals
  feruchemicalMetals: MetalId[]; // Selected / unlocked metals
  allomanticUnlockedMetals: MetalId[]; // Metals with Full Power unlocked (vs Nascent)
  feruchemicalUnlockedMetals: MetalId[]; // Metals with constructed Metalminds (vs Nascent)
  powerDiscoveryMethod: 'chosen' | 'rolled' | 'none';

  // Core Stats
  attributes: Attributes;
  skills: Record<string, number>; // rank per SkillId (0–5)
  eruditionSkills?: SkillId[]; // Scholar's Erudition temporary +1 skill slots
  expertises: CharacterExpertise[];
  talents: string[]; // Acquired talent IDs

  // Equipment & Currency
  startingKitId?: string;
  weapons: CharacterWeapon[];
  armor: CharacterArmor[];
  items: CharacterItem[];
  currency: {
    primary: number; // Boxings (Era 1 & 2)
    secondary: number; // Clips (10 clips = 1 boxing)
  };

  // Mistborn-specific Rewards
  hemalurgicSpikes: HemalurgicSpike[];
  medallions: FeruchemicalMedallion[];

  // Story
  purpose: string;
  obstacle: string;
  goals: CharacterGoal[];
  appearance: string;
  personality: string;
  backstory: string;
  connections: string;
  sessionNotes: string;

  // Live Play State
  live: {
    currentHealth: number;
    tempHealth: number;
    currentFocus: number;
    currentInvestiture: number;
    turnType: 'none' | 'fast' | 'slow';
    actionsRemaining: number;
    reactionAvailable: boolean;
    conditions: ActiveCondition[];
    injuries: CharacterInjury[];
    allomancyState: Record<string, AllomancyTracker>;
    feruchemyState: Record<string, MetalmindTracker>;
  };

  // Level-up history
  advancementLog: AdvancementEntry[];

  // Cloud / Share metadata
  shareSlug?: string;
  isPublic?: boolean;
  ownerId?: string;
}

export interface DerivedStats {
  tier: number;
  tierName: string;
  effectiveAttributes: Attributes;
  attributeCaps: Attributes;
  maxSkillRank: number;
  maxHealth: number;
  maxFocus: number;
  maxInvestiture: number;
  hasInvestiture: boolean;
  physicalDefense: number;
  cognitiveDefense: number;
  spiritualDefense: number;
  deflect: number;
  liftingCapacity: string;
  carryingCapacity: string;
  movementRate: number;
  recoveryDie: string;
  sensesRange: string;
  unarmedDamage: string;
  metallicArtLimit: number; // Max Investiture spendable on one burn (= tier + 1 or Allomancy ranks)
  metallicArtRange: number; // Feet based on Allomancy/Feruchemy rank
  isCompounderEligible: boolean;
  compoundMetals: MetalId[];
  isAlloyedResonanceEligible: boolean;
}

export interface LevelBudgets {
  level: number;
  tier: number;
  attributePointsTotal: number;
  maxAttribute: number;
  skillRanksFreeFromCreation: number;
  skillRanksFromLeveling: number;
  totalChosenSkillRanks: number;
  maxSkillRank: number;
  regularTalentsTotal: number; // Starting path key + (level - 1)
  ancestryBonusTalentsTotal: number; // Levels 1 (Human), 6, 11, 16, 21
  extraExpertisesFromIntellect: number;
}
