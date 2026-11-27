import { ActionCost, AttributeKey, CharacterArmor, CharacterItem, CharacterWeapon, MistbornEra, SkillId } from '../core/types';

// ============================================================================
// Multi-Setting Plugin Interface for Cosmere RPG
// Enables Mistborn (Scadrial) now and drop-in support for Stormlight (Roshar),
// Elantris (Sel), Warbreaker (Nalthis), etc. later.
// ============================================================================

export interface EraDefinition {
  id: MistbornEra;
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
  attributePointBudget: number; // 12 for Human & Koloss-Blooded, 6 + Blessing for Kandra
  maxAttributeBonus?: Partial<Record<AttributeKey, number>>;
  canTakeMetalbornPath: boolean;
  canonEras: MistbornEra[];
  startingTalents: string[]; // Automatic Lv 1 talents
  grantsFreeHeroicTalentAtLv1: boolean;
  ancestryTalentTreeId?: string;
}

export interface CultureDefinition {
  id: string;
  name: string;
  eras: MistbornEra[];
  region: string;
  description: string;
  exampleNames: string[];
  roleplayTip: string;
}

export interface TalentDefinition {
  id: string;
  name: string;
  treeId: string; // e.g., 'agent', 'agent_investigator', 'misting', 'metal_steel_allomancy', 'ancestry_kandra'
  treeName: string;
  category: 'heroic' | 'metalborn' | 'allomancy' | 'feruchemy' | 'ancestry';
  isKeyTalent?: boolean;
  actionCost: ActionCost;
  prerequisites: {
    level?: number;
    talents?: string[];
    skills?: { skill: SkillId; rank: number }[];
    ancestry?: string[];
    metalbornPath?: string[];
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
  canonEras: MistbornEra[];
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
  boxings: number;
  clips: number;
  completesAllomancyGoal?: boolean;
  completesFeruchemyGoal?: boolean;
  era1Weapons: Omit<CharacterWeapon, 'id'>[];
  era2Weapons: Omit<CharacterWeapon, 'id'>[];
  armor: Omit<CharacterArmor, 'id'>[];
  era1Items: Omit<CharacterItem, 'id'>[];
  era2Items: Omit<CharacterItem, 'id'>[];
}

export interface QuickArchetypeDefinition {
  id: string;
  name: string;
  subtitle: string;
  era: MistbornEra;
  ancestryId: string;
  kandraBlessing?: 'awareness' | 'potency' | 'presence' | 'stability' | 'fortitude';
  cultures: string[];
  startingPathId: string;
  metalbornPathId?: 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn' | null;
  allomanticMetals: string[];
  feruchemicalMetals: string[];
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
