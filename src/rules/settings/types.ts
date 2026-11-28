import {
  ActionCost,
  AttributeKey,
  CharacterArmor,
  CharacterItem,
  CharacterWeapon,
  RadiantOrderId,
  SettingEra,
  SingerFormId,
  SkillId,
  SurgeId,
} from '../core/types';

// ============================================================================
// Multi-Setting Plugin Interface for Cosmere RPG
// Supports Mistborn (Scadrial), Stormlight (Roshar), and future Cosmere worlds.
// ============================================================================

export interface EraDefinition {
  id: SettingEra;
  name: string;
  subtitle: string;
  timeframe: string;
  vibe: string;
  description: string;
  availableMetalbornPaths: string[];
  canonAncestries: string[];
}

export interface AncestryDefinition {
  id: string;
  name: string;
  tagline: string;
  description: string;
  beginnerNote: string;
  attributePointBudget: number; // 12 for Human, Singer & Koloss-Blooded, 6 + Blessing for Kandra
  maxAttributeBonus?: Partial<Record<AttributeKey, number>>;
  canTakeMetalbornPath: boolean;
  canonEras: SettingEra[];
  startingTalents: string[]; // Automatic Lv 1 talents
  grantsFreeHeroicTalentAtLv1: boolean;
  ancestryTalentTreeId?: string;
}

export interface CultureDefinition {
  id: string;
  name: string;
  eras: SettingEra[];
  region: string;
  description: string;
  exampleNames: string[];
  roleplayTip: string;
}

export interface TalentDefinition {
  id: string;
  name: string;
  treeId: string; // e.g., 'agent', 'windrunner', 'surge_gravitation', 'metal_steel_allomancy', 'ancestry_singer'
  treeName: string;
  category: 'heroic' | 'metalborn' | 'allomancy' | 'feruchemy' | 'radiant' | 'surge' | 'ancestry';
  isKeyTalent?: boolean;
  actionCost: ActionCost;
  prerequisites: {
    level?: number;
    talents?: string[];
    skills?: { skill: SkillId; rank: number }[];
    ancestry?: string[];
    metalbornPath?: string[];
    radiantOrder?: RadiantOrderId[];
    idealLevel?: number;
    surge?: SurgeId;
    requiresDifferentTwinbornMetals?: boolean;
    requiresSameTwinbornMetal?: boolean;
  };
  summary: string;
  rules: string;
  beginnerTip?: string;
}

export interface HeroicSpecialtyDefinition {
  id: string;
  name: string;
  tagline: string;
  canonEras: SettingEra[];
  description: string;
  exampleArchetypes: string;
  talents: TalentDefinition[];
}

export interface HeroicPathDefinition {
  id: string;
  name: string;
  tagline: string;
  description: string;
  startingSkill: SkillId;
  keyTalentId: string;
  keyTalent: TalentDefinition;
  recommendedAttributes: AttributeKey[];
  bookInspirations: string;
  specialties: HeroicSpecialtyDefinition[];
}

export interface StartingKitDefinition {
  id: string;
  name: string;
  tagline: string;
  description: string;
  boxings: number; // Primary currency (Boxings on Scadrial, Marks on Roshar)
  clips: number; // Secondary currency (Clips on Scadrial, Chips on Roshar)
  completesAllomancyGoal?: boolean;
  completesFeruchemyGoal?: boolean;
  advancesFirstIdealSteps?: number; // e.g., Stormlight Prisoner kit grants 2 checks on Speak the First Ideal!
  bonusExpertise?: string; // e.g., Academic kit grants Literature/Reference Book expertise
  grantsPatron?: string; // e.g., Courtier kit grants House Patron
  era1Weapons: Omit<CharacterWeapon, 'id'>[];
  era2Weapons: Omit<CharacterWeapon, 'id'>[];
  armor: Omit<CharacterArmor, 'id'>[];
  era1Items: Omit<CharacterItem, 'id'>[];
  era2Items: Omit<CharacterItem, 'id'>[];
}

export interface QuickArchetypeDefinition {
  id: string;
  settingId?: 'mistborn' | 'stormlight';
  name: string;
  subtitle: string;
  era: SettingEra;
  ancestryId: string;
  kandraBlessing?: 'awareness' | 'potency' | 'presence' | 'stability' | 'fortitude';
  singerForm?: SingerFormId;
  knownSingerForms?: SingerFormId[];
  cultures: string[];
  startingPathId: string;
  metalbornPathId?: 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn' | null;
  allomanticMetals: string[];
  feruchemicalMetals: string[];
  radiantOrderId?: RadiantOrderId | null;
  radiantIdeal?: number;
  sprenName?: string;
  shardblade?: { owned: boolean; type: 'radiant' | 'deadeye'; name: string; form: string; summoned: boolean };
  shardplate?: { owned: boolean; type: 'radiant' | 'deadeye'; equipped: boolean; charges: number; maxCharges: number };
  attributes: Record<AttributeKey, number>;
  chosenSkills: Record<string, number>;
  bonusTalentId?: string;
  startingKitId: string;
  purpose: string;
  obstacle: string;
  playstyleSummary: string;
}

export interface CosmereSettingDefinition {
  id: string;
  name: string;
  worldName: string;
  status: 'active' | 'coming_soon';
  tagline: string;
  description: string;
  currencyPrimary: string;
  currencySecondary: string;
  investedSystemName: string; // "Metallic Arts" for Mistborn, "Surgebinding" for Stormlight
  eras: EraDefinition[];
  ancestries: AncestryDefinition[];
  cultures: CultureDefinition[];
  heroicPaths: HeroicPathDefinition[];
  startingKits: StartingKitDefinition[];
  quickArchetypes: QuickArchetypeDefinition[];
}
