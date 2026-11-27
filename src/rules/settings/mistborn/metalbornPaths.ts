import { AttributeKey, MetalId, MistbornEra } from '../../core/types';
import { TalentDefinition } from '../types';

export interface MetalbornPathDefinition {
  id: 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn';
  name: string;
  tagline: string;
  canonEras: MistbornEra[];
  description: string;
  beginnerExplanation: string;
  exampleCharacters: string;
  keyTalentId: string;
  startingSkillsText: string;
  usesAllomancy: boolean;
  usesFeruchemy: boolean;
  metalChoiceMode: 'one_allomancy' | 'all_era_allomancy' | 'all_era_feruchemy' | 'one_feruchemy' | 'one_each';
  recommendedAttributes: AttributeKey[];
  talents: TalentDefinition[];
}

export const MISTBORN_METALBORN_PATHS: MetalbornPathDefinition[] = [
  // ==========================================================================
  // 1. MISTING (Era 1 & Era 2)
  // ==========================================================================
  {
    id: 'misting',
    name: 'Misting',
    tagline: 'Burn ONE Allomantic metal — and master it faster and deeper than any Mistborn.',
    canonEras: ['era1', 'era2', 'custom'],
    description:
      'Mistings are the most common Metalborn across both Era 1 and Era 2. Because you focus exclusively on a single metal (Coinshot, Lurcher, Thug, Tineye, Rioter, Soother, Slider, etc.), you reach deadly mastery and even Allomantic Savantism while still having plenty of talents for Heroic Paths!',
    beginnerExplanation:
      'Best starting magic path for beginners! Only ONE metal to learn, Allomancy starts at Rank 2, and you have room for cool Heroic talents too.',
    exampleCharacters: 'Spook (Tineye), Breeze (Soother), Ham (Thug), Clubs (Smoker), Marasi (Pulser)',
    keyTalentId: 'misting_snap',
    startingSkillsText: 'Allomancy 2 (1 from starting path + 1 from Misting Snap)',
    usesAllomancy: true,
    usesFeruchemy: false,
    metalChoiceMode: 'one_allomancy',
    recommendedAttributes: ['willpower', 'awareness', 'presence'],
    talents: [
      {
        id: 'misting_snap',
        name: 'Misting Snap',
        treeId: 'misting',
        treeName: 'Misting Path',
        category: 'metalborn',
        isKeyTalent: true,
        actionCost: 'passive',
        prerequisites: { ancestry: ['human', 'koloss_blooded'] },
        summary: 'Unlock Investiture (2 + higher of AWA/PRE), Drink Vial, Allomancy skill, and 1 Allomantic metal!',
        rules:
          'You Snap as a Misting: gain Investiture pool (2 + higher of Awareness or Presence), the Drink Vial (▶) action, +1 rank in Allomancy (WIL), and choose 1 Allomantic power. Gain the goal "Train Your Power" to unlock its Full Power & Metal Talent Tree (already completed at Lv 2+ or with Runaway Kit!).',
        beginnerTip: 'Remember: Willpower drives Allomancy tests; Awareness or Presence increases your Investiture pool!',
      },
      {
        id: 'reflexive_burn',
        name: 'Instinctual Burn',
        treeId: 'misting',
        treeName: 'Misting Path',
        category: 'metalborn',
        actionCost: 'reaction',
        prerequisites: { talents: ['misting_snap'], skills: [{ skill: 'allomancy', rank: 2 }] },
        summary: 'Burn your metal as a Reaction when danger strikes — even before your turn!',
        rules: 'Reaction: When combat begins or you are targeted by an attack/hazard, immediately burn your Allomantic metal (spending its Investiture cost) to gain its protective or sensory effects right away.',
      },
      {
        id: 'expanded_reserves',
        name: 'Deep Reserves',
        treeId: 'misting',
        treeName: 'Misting Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['misting_snap'], skills: [{ skill: 'allomancy', rank: 2 }] },
        summary: 'Permanently increase Maximum Investiture by +2 and stretch vials further.',
        rules: 'Increase your Maximum Investiture by +2 (automatically reflected on your sheet!). Drinking a metal vial restores your entire Investiture pool.',
      },
      {
        id: 'powerhouse_burn',
        name: 'Allomantic Powerhouse',
        treeId: 'misting',
        treeName: 'Misting Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['expanded_reserves'], skills: [{ skill: 'allomancy', rank: 3 }] },
        summary: 'Flare your single metal with extraordinary raw output (+1 Metallic Art Limit).',
        rules: 'Increase your Metallic Art Investiture spend limit by +1, and once per round when flaring your metal, add Advantage to your Allomancy test.',
      },
      {
        id: 'allomantic_savantism',
        name: 'Allomantic Savantism',
        treeId: 'misting',
        treeName: 'Misting Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['powerhouse_burn'], skills: [{ skill: 'allomancy', rank: 5 }], level: 16 },
        summary: 'Legendary Tier 4 mastery: your spiritweb reshapes around your metal (with withdrawal risk).',
        rules: 'Your single metal operates continuously at minimal cost (1 less Investiture per burn, minimum 0 for passive sense/boost). If your metal ever runs out completely, you suffer Savant Withdrawal (Disoriented or Diminished [-1]) until you drink a fresh vial.',
      },
    ],
  },

  // ==========================================================================
  // 2. MISTBORN (Era 1 Canon, Optional Era 2)
  // ==========================================================================
  {
    id: 'mistborn',
    name: 'Mistborn',
    tagline: 'Legendary masters of ALL Allomantic metals — soaring through Luthadel’s mists.',
    canonEras: ['era1', 'custom'],
    description:
      'Rare, feared, and mythic in Era 1, a full Mistborn can burn every Allomantic metal available in their era! To stay balanced with specialized Mistings, you unlock Full Powers metal-pair by metal-pair through Goals while deciding which metals to specialize deeply in.',
    beginnerExplanation:
      'Play like Vin or Kelsier! You can burn ALL metals in your era. Start with Nascent powers across your metals and unlock Full Power pairs (e.g., Iron & Steel, Tin & Pewter) via Goals or higher-level creation.',
    exampleCharacters: 'Vin, Kelsier, Elend Venture, Zane, Shan Elariel',
    keyTalentId: 'mistborn_snap',
    startingSkillsText: 'Allomancy 2 (1 from starting path + 1 from Mistborn Snap)',
    usesAllomancy: true,
    usesFeruchemy: false,
    metalChoiceMode: 'all_era_allomancy',
    recommendedAttributes: ['willpower', 'awareness', 'speed'],
    talents: [
      {
        id: 'mistborn_snap',
        name: 'Mistborn Snap',
        treeId: 'mistborn',
        treeName: 'Mistborn Path',
        category: 'metalborn',
        isKeyTalent: true,
        actionCost: 'passive',
        prerequisites: { ancestry: ['human', 'koloss_blooded'] },
        summary: 'Gain Investiture, Drink Vial, Allomancy skill, and access to ALL Era Allomantic metals!',
        rules:
          'You Snap as a full Mistborn: gain Investiture (2 + higher of AWA/PRE), Drink Vial (▶), +1 Allomancy (WIL), and Nascent access to all era Allomantic metals. Completing "Train Your Power" unlocks Full Power for one base+alloy metal pair (repeat to master additional pairs!).',
      },
      {
        id: 'dual_burn',
        name: 'Seamless Dual-Burn',
        treeId: 'mistborn',
        treeName: 'Mistborn Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['mistborn_snap'], skills: [{ skill: 'allomancy', rank: 2 }] },
        summary: 'Maintain two active metals at once effortlessly (e.g., Tin + Pewter or Steel + Iron).',
        rules: 'When you already have one metal burning, activating or maintaining a second metal reduces its total Investiture cost by 1 (minimum 1) once per round.',
      },
      {
        id: 'mist_dancer',
        name: 'Mistcloak Acrobat',
        treeId: 'mistborn',
        treeName: 'Mistborn Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['mistborn_snap'], skills: [{ skill: 'allomancy', rank: 2 }] },
        summary: 'Combine Steelpushes, Ironpulls, and Pewter leaps with fluid grace.',
        rules: 'While wearing a mistcloak and burning any Physical metal, gain Advantage on Agility tests and reduce falling damage by 30 ft.',
      },
      {
        id: 'quick_vial',
        name: 'Combat Vial Swig',
        treeId: 'mistborn',
        treeName: 'Mistborn Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['dual_burn'], skills: [{ skill: 'allomancy', rank: 3 }] },
        summary: 'Drink a multi-metal Mistborn vial as a Free Action once per scene!',
        rules: 'Once per scene (or by spending 1 Focus), use Drink Vial as a Free Action (▷) to refill your Investiture mid-air or mid-duel.',
      },
      {
        id: 'allomantic_symphony',
        name: 'Symphony of Metals',
        treeId: 'mistborn',
        treeName: 'Mistborn Path',
        category: 'metalborn',
        actionCost: '1',
        prerequisites: { talents: ['quick_vial'], skills: [{ skill: 'allomancy', rank: 4 }], level: 11 },
        summary: 'Activate TWO distinct Allomantic metals in a single fluid Action.',
        rules: 'Action (▶, 1 Focus): Simultaneously activate two different unlocked Allomantic metals (paying their Investiture costs) — e.g., burn Pewter + Steelpush or Tin + Bronze at once!',
      },
    ],
  },

  // ==========================================================================
  // 3. FERUCHEMIST (Era 1 Canon, Optional Era 2)
  // ==========================================================================
  {
    id: 'feruchemist',
    name: 'Feruchemist',
    tagline: 'Keepers of Terris who wear metalminds of every metal — storing traits to unleash later.',
    canonEras: ['era1', 'custom'],
    description:
      'Full Feruchemists can store and tap every Feruchemical metalmind — strength in Pewter, speed in Steel, memories in Copper, health in Gold, weight in Iron, and mental speed in Zinc. You can wear a number of active metalminds at once equal to your Intellect (minimum 1) and unlock pairs through Goals.',
    beginnerExplanation:
      'Play like Sazed! Store traits during quiet moments (accepting a brief penalty) to build up Metalmind Charges, then Tap those charges for explosive bursts when it matters most!',
    exampleCharacters: 'Sazed, Tindwyl, Terris Keepers of Era 1',
    keyTalentId: 'feruchemist_heritage',
    startingSkillsText: 'Feruchemy 2 (1 from starting path + 1 from Feruchemist Heritage)',
    usesAllomancy: false,
    usesFeruchemy: true,
    metalChoiceMode: 'all_era_feruchemy',
    recommendedAttributes: ['intellect', 'willpower', 'awareness'],
    talents: [
      {
        id: 'feruchemist_heritage',
        name: 'Feruchemist Heritage',
        treeId: 'feruchemist',
        treeName: 'Feruchemist Path',
        category: 'metalborn',
        isKeyTalent: true,
        actionCost: 'passive',
        prerequisites: { ancestry: ['human', 'koloss_blooded'] },
        summary: 'Unlock Feruchemy (INT), Investiture, and access to ALL Era Feruchemical metalminds!',
        rules:
          'Gain Feruchemy (INT) +1 rank, Investiture pool, and access to all era Feruchemical powers. You can actively wear metalminds for up to your Intellect (min 1) metals at a time. Gain "Construct Your Metalminds" to forge full metalmind pairs (Keeper Kit completes your first pair!).',
      },
      {
        id: 'master_jeweler',
        name: 'Deep Metalminds',
        treeId: 'feruchemist',
        treeName: 'Feruchemist Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['feruchemist_heritage'], skills: [{ skill: 'feruchemy', rank: 2 }] },
        summary: 'Increase max Charges of every metalmind by +Tier and wear +2 extra metalminds.',
        rules: 'Increase the maximum charges each of your metalminds holds by +your Tier, and increase the number of metalminds you can actively wear simultaneously by +2.',
      },
      {
        id: 'effortless_storing',
        name: 'Keeper’s Discipline',
        treeId: 'feruchemist',
        treeName: 'Feruchemist Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['feruchemist_heritage'], skills: [{ skill: 'feruchemy', rank: 2 }] },
        summary: 'Store charges twice as fast during rests and soften storing drawbacks.',
        rules: 'During any Short or Long Rest, fill double the normal charges into up to two metalminds without hindering your rest recovery.',
      },
      {
        id: 'quick_tap',
        name: 'Quick Tap',
        treeId: 'feruchemist',
        treeName: 'Feruchemist Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['master_jeweler'], skills: [{ skill: 'feruchemy', rank: 3 }], level: 6 },
        summary: 'Spend 2 Focus to gain a bonus Action solely to Tap a metalmind!',
        rules: 'Spend 2 Focus to gain an extra Action (▶) this turn usable to Tap any worn metalmind, letting you combine Strength, Speed, and Health taps seamlessly.',
      },
      {
        id: 'reflexive_tap',
        name: 'Instinctive Tap',
        treeId: 'feruchemist',
        treeName: 'Feruchemist Path',
        category: 'metalborn',
        actionCost: 'reaction',
        prerequisites: { talents: ['quick_tap'], skills: [{ skill: 'feruchemy', rank: 4 }], level: 11 },
        summary: 'Tap a defensive metalmind (Gold, Steel, Iron, or Brass) as a Reaction!',
        rules: 'Reaction: When struck by an attack or hazard, immediately spend charges from one worn metalmind to heal, surge speed, anchor weight, or resist damage.',
      },
    ],
  },

  // ==========================================================================
  // 4. FERRING (Era 2 Canon, Optional Era 1)
  // ==========================================================================
  {
    id: 'ferring',
    name: 'Ferring',
    tagline: 'Master ONE Feruchemical metalmind — storing and tapping a single trait with surgical skill.',
    canonEras: ['era2', 'custom'],
    description:
      'Born in Era 2 after Harmony reshaped Terris bloodlines, Ferrings wield a single Feruchemical art (Bloodmaker, Steelrunner, Skimmer, Sparker, Archivist, Spinner, etc.) and pair it effortlessly with Heroic Paths.',
    beginnerExplanation:
      'Super fun & clean! Pick ONE trait to bank in jewelry and unleash on demand (like Gold healing, Steel speed, Zinc genius, or Chromium luck).',
    exampleCharacters: 'Bloodmakers, Steelrunners, Elendel Sparkers, Malwish Firesouls',
    keyTalentId: 'ferring_heritage',
    startingSkillsText: 'Feruchemy 2 (1 from starting path + 1 from Ferring Heritage)',
    usesAllomancy: false,
    usesFeruchemy: true,
    metalChoiceMode: 'one_feruchemy',
    recommendedAttributes: ['intellect', 'willpower', 'awareness'],
    talents: [
      {
        id: 'ferring_heritage',
        name: 'Ferring Heritage',
        treeId: 'ferring',
        treeName: 'Ferring Path',
        category: 'metalborn',
        isKeyTalent: true,
        actionCost: 'passive',
        prerequisites: { ancestry: ['human', 'koloss_blooded'] },
        summary: 'Unlock Feruchemy (INT), Investiture, and ONE Feruchemical power!',
        rules:
          'Gain Feruchemy (INT) +1 rank, Investiture pool, and choose 1 Feruchemical power. Gain the goal "Construct Your Metalmind" (already completed at Lv 2+ or with Keeper Kit!).',
      },
      {
        id: 'deep_metalmind',
        name: 'Deeply Forged Metalmind',
        treeId: 'ferring',
        treeName: 'Ferring Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['ferring_heritage'] },
        summary: 'Increase your metalmind’s max Charges by +2 (+Tier) and conceal it easily.',
        rules: 'Your primary metalmind holds +2 + Tier extra maximum Charges and can be disguised as everyday jewelry, cufflinks, or coat buttons.',
      },
      {
        id: 'ferring_quick_tap',
        name: 'Rapid Tap',
        treeId: 'ferring',
        treeName: 'Ferring Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['deep_metalmind'], skills: [{ skill: 'feruchemy', rank: 2 }] },
        summary: 'Tap 1 Charge from your metalmind as a Free Action once per round!',
        rules: 'Once per round, Tap 1 Charge from your metalmind as a Free Action (▷) without slowing down your turn.',
      },
      {
        id: 'ferring_surge',
        name: 'Overdraw Reserve',
        treeId: 'ferring',
        treeName: 'Ferring Path',
        category: 'metalborn',
        actionCost: '1',
        prerequisites: { talents: ['ferring_quick_tap'], skills: [{ skill: 'feruchemy', rank: 3 }], level: 6 },
        summary: 'Tap up to double your normal charge limit in a single cinematic burst.',
        rules: 'Once per scene, tap up to 4 charges at once for an extraordinary surge of your stored trait, gaining Advantage on the associated test.',
      },
      {
        id: 'ferring_mastery',
        name: 'Feruchemical Savant',
        treeId: 'ferring',
        treeName: 'Ferring Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['ferring_surge'], skills: [{ skill: 'feruchemy', rank: 4 }], level: 11 },
        summary: 'Gain 1 free Charge after every Short Rest and tap efficiently.',
        rules: 'Your body harmonizes with your metalmind: automatically gain 2 Charges during any Short Rest and reduce Focus costs tied to your Feruchemy talents by 1.',
      },
    ],
  },

  // ==========================================================================
  // 5. TWINBORN (Era 2 Canon, Optional Era 1)
  // ==========================================================================
  {
    id: 'twinborn',
    name: 'Twinborn',
    tagline: 'Combine ONE Allomantic + ONE Feruchemical power — unlocking Resonance or Compounding!',
    canonEras: ['era2', 'custom'],
    description:
      'The crown jewel of Era 2 character building! A Twinborn wields both an Allomantic metal AND a Feruchemical metal. Different metals unlock unique Alloyed Resonance combos (like Wax’s Crasher Steel+Iron or Wayne’s Bendalloy+Gold), while matching metals unlock the terrifying power of Compounding!',
    beginnerExplanation:
      'The iconic Wax & Wayne experience! Pick 1 Allomancy metal + 1 Feruchemy metal (or roll randomly!). Starts with Discipline 1, Allomancy 1, and Feruchemy 1.',
    exampleCharacters: 'Waxillium Ladrian (Steel/Iron), Wayne (Bendalloy/Gold), Miles Hundredlives (Gold/Gold Compounder)',
    keyTalentId: 'twinborn_heritage',
    startingSkillsText: 'Discipline 1, Allomancy 1, and Feruchemy 1',
    usesAllomancy: true,
    usesFeruchemy: true,
    metalChoiceMode: 'one_each',
    recommendedAttributes: ['willpower', 'intellect', 'awareness'],
    talents: [
      {
        id: 'twinborn_heritage',
        name: 'Twinborn Heritage',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        isKeyTalent: true,
        actionCost: 'passive',
        prerequisites: { ancestry: ['human', 'koloss_blooded'] },
        summary: 'Unlock BOTH Allomancy (WIL) & Feruchemy (INT), Investiture, 1 Allomantic metal & 1 Feruchemical metal!',
        rules:
          'Gain Investiture (2 + higher of AWA/PRE), Drink Vial (▶), Allomancy 1, Feruchemy 1, and choose 1 Allomantic power + 1 Feruchemical power. Receive both "Train Your Power" and "Construct Your Metalmind" goals (unlocked at Lv 2+ or via kits).',
      },
      {
        id: 'twin_focus',
        name: 'Harmonized Arts',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        actionCost: 'free',
        prerequisites: { talents: ['twinborn_heritage'], skills: [{ skill: 'allomancy', rank: 2 }] },
        summary: 'Burn your Allomantic metal and Tap your Feruchemical metalmind in the same turn smoothly.',
        rules: 'Once per turn when you Burn your Allomantic metal, you may Tap 1 Charge from your metalmind as a Free Action (▷) — or vice versa!',
      },
      {
        id: 'alloyed_resonance',
        name: 'Alloyed Resonance',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: {
          talents: ['twin_focus'],
          requiresDifferentTwinbornMetals: true,
          skills: [{ skill: 'allomancy', rank: 2 }, { skill: 'feruchemy', rank: 2 }],
        },
        summary: 'Two DIFFERENT metals unlock a unique signature synergy (like Wax’s Steel Bubble or Wayne’s rapid speed-bubble healing)!',
        rules: 'Prerequisite: Your Allomantic and Feruchemical metals must be DIFFERENT. Whenever you combine both powers in the same scene, gain Advantage on one test, +1 Opportunity once per scene, and a signature combined effect approved with your GM (e.g., Steel+Iron = automatic Steel Bubble deflection!).',
      },
      {
        id: 'compounder',
        name: 'Compounding',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        actionCost: '1',
        prerequisites: {
          talents: ['twin_focus'],
          requiresSameTwinbornMetal: true,
          skills: [{ skill: 'allomancy', rank: 3 }, { skill: 'feruchemy', rank: 3 }],
          level: 6,
        },
        summary: 'MATCHING metals only! Swallow & burn your own charged metalmind to generate massive multiplied Feruchemical Charges!',
        rules: 'Prerequisite: Your Allomantic and Feruchemical powers use the SAME metal. Action (▶): Spend 2 Investiture + 1 Charge in a swallowed metalmind flake to fuel Preservation’s power through Feruchemy — immediately gain +5 Charges (up to your max) or unleash a supercharged Tap with double effect!',
      },
      {
        id: 'twin_instinct',
        name: 'Reflexive Synergy',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        actionCost: 'reaction',
        prerequisites: { talents: ['twin_focus'], skills: [{ skill: 'allomancy', rank: 3 }], level: 8 },
        summary: 'React with either your Allomancy OR Feruchemy at a moment’s notice.',
        rules: 'Reaction (1 Focus): Trigger a 1-Action Burn of your Allomantic metal OR Tap 1–2 Charges from your metalmind in response to an attack or ambush.',
      },
      {
        id: 'twin_apex',
        name: 'Pinnacle of Scadrial',
        treeId: 'twinborn',
        treeName: 'Twinborn Path',
        category: 'metalborn',
        actionCost: 'passive',
        prerequisites: { talents: ['twin_instinct'], skills: [{ skill: 'allomancy', rank: 4 }, { skill: 'feruchemy', rank: 4 }], level: 11 },
        summary: '+2 Max Investiture, +3 Max Metalmind Charges, and +1 Metallic Art Limit.',
        rules: 'Your dual heritage reaches mythic harmony: gain +2 Max Investiture, +3 Max Metalmind Charges, and +1 Metallic Art spend limit.',
      },
    ],
  },
];

export const ALL_METALBORN_PATH_TALENTS: TalentDefinition[] = MISTBORN_METALBORN_PATHS.flatMap(
  (p) => p.talents
);

// ============================================================================
// Official Mistborn Handbook d20 Genetic Discovery Tables
// ============================================================================

export function rollMetallicArtDiscovery(era: MistbornEra): {
  roll: number;
  pathId: 'none' | 'misting' | 'mistborn' | 'feruchemist' | 'ferring' | 'twinborn';
  label: string;
} {
  const roll = Math.floor(Math.random() * 20) + 1;
  if (era === 'era1') {
    if (roll <= 5) return { roll, pathId: 'none', label: 'No Metallic Art — Choose a Heroic Path!' };
    if (roll <= 14) return { roll, pathId: 'misting', label: 'Misting (One Allomantic Power)' };
    if (roll <= 17) return { roll, pathId: 'feruchemist', label: 'Terris Feruchemist (All Era 1 Metalminds)' };
    return { roll, pathId: 'mistborn', label: 'Full Mistborn! (Legendary Era 1 Bloodline)' };
  }
  // Era 2 / Custom official table
  if (roll <= 4) return { roll, pathId: 'none', label: 'No Metallic Art — Choose a Heroic Path!' };
  if (roll <= 9) return { roll, pathId: 'ferring', label: 'Ferring (One Feruchemical Power)' };
  if (roll <= 14) return { roll, pathId: 'misting', label: 'Misting (One Allomantic Power)' };
  if (roll <= 17) {
    const coin = Math.random() < 0.5 ? 'misting' : 'ferring';
    return {
      roll,
      pathId: coin,
      label: `Player’s Choice (Misting or Ferring) → Rolled ${coin === 'misting' ? 'Misting' : 'Ferring'}`,
    };
  }
  return { roll, pathId: 'twinborn', label: 'Twinborn! (One Allomantic + One Feruchemical Power)' };
}

const ALLOMANCY_D20: { min: number; max: number; metal: MetalId }[] = [
  { min: 1, max: 2, metal: 'iron' },
  { min: 3, max: 4, metal: 'steel' },
  { min: 5, max: 6, metal: 'tin' },
  { min: 7, max: 8, metal: 'pewter' },
  { min: 9, max: 9, metal: 'zinc' },
  { min: 10, max: 10, metal: 'brass' },
  { min: 11, max: 11, metal: 'copper' },
  { min: 12, max: 12, metal: 'bronze' },
  { min: 13, max: 13, metal: 'chromium' },
  { min: 14, max: 14, metal: 'nicrosil' },
  { min: 15, max: 15, metal: 'aluminum' },
  { min: 16, max: 16, metal: 'duralumin' },
  { min: 17, max: 17, metal: 'cadmium' },
  { min: 18, max: 18, metal: 'bendalloy' },
  { min: 19, max: 19, metal: 'gold' },
  { min: 20, max: 20, metal: 'electrum' },
];

const FERUCHEMY_D20: { min: number; max: number; metal: MetalId }[] = [
  { min: 1, max: 1, metal: 'iron' },
  { min: 2, max: 2, metal: 'steel' },
  { min: 3, max: 3, metal: 'tin' },
  { min: 4, max: 4, metal: 'pewter' },
  { min: 5, max: 6, metal: 'zinc' },
  { min: 7, max: 8, metal: 'brass' },
  { min: 9, max: 10, metal: 'copper' },
  { min: 11, max: 12, metal: 'bronze' },
  { min: 13, max: 13, metal: 'chromium' },
  { min: 14, max: 14, metal: 'nicrosil' },
  { min: 15, max: 15, metal: 'aluminum' },
  { min: 16, max: 16, metal: 'duralumin' },
  { min: 17, max: 17, metal: 'cadmium' },
  { min: 18, max: 18, metal: 'bendalloy' },
  { min: 19, max: 19, metal: 'gold' },
  { min: 20, max: 20, metal: 'electrum' },
];

export function rollAllomanticMetal(era: MistbornEra): { roll: number; metal: MetalId } {
  // In Era 1, reroll Era 2–only metals (chromium, nicrosil, aluminum, cadmium, bendalloy)
  const era1Allowed: MetalId[] = ['iron', 'steel', 'tin', 'pewter', 'zinc', 'brass', 'copper', 'bronze', 'duralumin', 'gold', 'electrum'];
  for (let i = 0; i < 30; i++) {
    const roll = Math.floor(Math.random() * 20) + 1;
    const found = ALLOMANCY_D20.find((r) => roll >= r.min && roll <= r.max)!;
    if (era !== 'era1' || era1Allowed.includes(found.metal)) {
      return { roll, metal: found.metal };
    }
  }
  return { roll: 3, metal: 'steel' };
}

export function rollFeruchemicalMetal(): { roll: number; metal: MetalId } {
  const roll = Math.floor(Math.random() * 20) + 1;
  const found = FERUCHEMY_D20.find((r) => roll >= r.min && roll <= r.max)!;
  return { roll, metal: found.metal };
}
