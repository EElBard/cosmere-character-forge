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

export type SurgeId =
  | 'adhesion'
  | 'gravitation'
  | 'division'
  | 'abrasion'
  | 'progression'
  | 'illumination'
  | 'transformation'
  | 'transportation'
  | 'cohesion'
  | 'tension';

export type InvestedSkillId = 'allomancy' | 'feruchemy' | SurgeId | string;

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
export type StormlightEra = 'war_of_reckoning' | 'true_desolation' | 'custom';
export type SettingEra = MistbornEra | StormlightEra;

export type RadiantOrderId =
  | 'windrunner'
  | 'skybreaker'
  | 'dustbringer'
  | 'edgedancer'
  | 'truthwatcher'
  | 'lightweaver'
  | 'elsecaller'
  | 'willshaper'
  | 'stoneward'
  | 'bondsmith';

export type SingerFormId =
  | 'dullform'
  | 'mateform'
  | 'workform'
  | 'artform'
  | 'mediationform'
  | 'nimbleform'
  | 'warform'
  | 'scholarform'
  | 'envoyform'
  | 'direform'
  | 'stormform'
  | 'nightform';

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
  skill: 'light_weaponry' | 'heavy_weaponry' | 'athletics' | 'allomancy' | 'discipline' | SurgeId;
  damageDie: string; // e.g. '1d6', '1d8', '2d6', '2d8'
  damageType: 'keen' | 'impact' | 'energy' | 'vital' | 'spirit';
  range: string; // e.g. 'Melee', '30/120 ft.'
  traits: string[];
  expertTrait?: string;
  ammo?: number;
  maxAmmo?: number;
  equipped: boolean;
  era?: SettingEra[];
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
  category:
    | 'gear'
    | 'vial'
    | 'metalmind'
    | 'medallion'
    | 'spike'
    | 'fabrial'
    | 'sphere'
    | 'consumable';
  description?: string;
  metal?: MetalId;
  charges?: number;
  maxCharges?: number;
}

export interface CharacterFabrial {
  id: string;
  name: string;
  fabrialType: 'augmenter' | 'conjoiner' | 'warning' | 'soulcaster' | 'utility';
  effect: string;
  charges: number;
  maxCharges: number;
  notes?: string;
}

export interface ShardbladeState {
  owned: boolean;
  type: 'radiant' | 'deadeye';
  name: string;
  form: string; // e.g., "Longsword", "Spear", "Greatsword", "Shield"
  summoned: boolean;
}

export interface ShardplateState {
  owned: boolean;
  type: 'radiant' | 'deadeye';
  equipped: boolean;
  charges: number;
  maxCharges: number;
}

export interface CharacterGoal {
  id: string;
  title: string;
  description: string;
  type: 'personal' | 'metalborn' | 'radiant' | 'organization' | 'story';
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
  settingId: string; // 'mistborn' | 'stormlight'
  era: SettingEra;
  createdAt: string;
  updatedAt: string;

  // Identity
  name: string;
  playerName: string;
  pronouns: string;
  concept: string;
  level: number;

  // Origins
  ancestryId: string; // Mistborn: 'human' | 'kandra' | 'koloss_blooded' ; Stormlight: 'human' | 'singer'
  kandraBlessing?: KandraBlessingId;
  kandraDisguise?: KandraDisguise;
  singerForm?: SingerFormId;
  knownSingerForms?: SingerFormId[];
  culturalExpertises: string[];

  // Paths & Powers (Mistborn & Stormlight)
  startingPathId: string; // Heroic path id OR Metalborn path id
  metalbornPathId?: 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn' | null;
  allomanticMetals: MetalId[]; // Selected / unlocked metals
  feruchemicalMetals: MetalId[]; // Selected / unlocked metals
  allomanticUnlockedMetals: MetalId[]; // Metals with Full Power unlocked (vs Nascent)
  feruchemicalUnlockedMetals: MetalId[]; // Metals with constructed Metalminds (vs Nascent)
  powerDiscoveryMethod: 'chosen' | 'rolled' | 'none';

  // Stormlight Radiant & Surgebinding state
  radiantOrderId?: RadiantOrderId | null;
  radiantIdeal?: number; // 0 = aspiring, 1–5 = Sworn Ideal
  sprenName?: string;
  sprenType?: string;
  enlightenedSpren?: boolean; // Enlightened Truthwatcher (Sja-anat)
  unlockedSurges?: SurgeId[];
  shardblade?: ShardbladeState;
  shardplate?: ShardplateState;
  fabrials?: CharacterFabrial[];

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
    primary: number; // Boxings (Scadrial) or Marks (Roshar)
    secondary: number; // Clips (Scadrial) or Chips (Roshar)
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
    infusedSpheres?: number;
    stormlightActive?: boolean;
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
