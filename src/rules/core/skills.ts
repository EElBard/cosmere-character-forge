import { AttributeKey, CoreSkillId, Realm } from './types';

export interface SkillDefinition {
  id: CoreSkillId | 'allomancy' | 'feruchemy';
  name: string;
  attribute: AttributeKey;
  attributeShort: 'STR' | 'SPD' | 'INT' | 'WIL' | 'AWA' | 'PRE';
  realm: Realm;
  isInvested?: boolean;
  shortDesc: string;
  beginnerExamples: string[];
  typicalUse: string;
}

export const CORE_SKILLS: SkillDefinition[] = [
  // ==========================================================================
  // PHYSICAL REALM (Strength & Speed)
  // ==========================================================================
  {
    id: 'agility',
    name: 'Agility',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    shortDesc: 'Balance, acrobatics, dodging hazards, and rooftop landings.',
    beginnerExamples: [
      'Leap across mist-slick rooftops in Luthadel',
      'Roll away from a collapsing warehouse beam',
      'Keep your footing atop a speeding Elendel train',
    ],
    typicalUse: 'Used for dodging area hazards (Avoid Danger), tumbling, and acrobatic movement.',
  },
  {
    id: 'athletics',
    name: 'Athletics',
    attribute: 'strength',
    attributeShort: 'STR',
    realm: 'physical',
    shortDesc: 'Climbing, swimming, grappling, sprinting, and unarmed strikes.',
    beginnerExamples: [
      'Throw a punch or grapple a Hazekiller',
      'Scale a noble keep wall with bare hands',
      'Shove an enemy off a balcony or kick down a door',
    ],
    typicalUse: 'Also the attack skill for Unarmed Strikes and Grappling in combat!',
  },
  {
    id: 'heavy_weaponry',
    name: 'Heavy Weaponry',
    attribute: 'strength',
    attributeShort: 'STR',
    realm: 'physical',
    shortDesc: 'Two-handed blades, hammers, staves, rifles, and shotguns.',
    beginnerExamples: [
      'Swing a massive koloss greatsword or dueling staff',
      'Fire a heavy rifle or scattergun across the Roughs',
      'Wield a Hazekiller polearm against a Coinshot',
    ],
    typicalUse: 'Attack roll skill for heavy melee weapons and long guns (rifles & shotguns).',
  },
  {
    id: 'light_weaponry',
    name: 'Light Weaponry',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    shortDesc: 'Daggers, dueling canes, swords, pistols, and thrown weapons.',
    beginnerExamples: [
      'Strike cleanly with obsidian glass daggers',
      'Quick-draw a revolver in an Elendel alley',
      'Parry and riposte with a weighted dueling cane',
    ],
    typicalUse: 'Attack roll skill for finesse melee weapons, glass daggers, and handguns/revolvers.',
  },
  {
    id: 'stealth',
    name: 'Stealth',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    shortDesc: 'Moving unseen through mists, shadows, and crowded ballrooms.',
    beginnerExamples: [
      'Slip past Steel Ministry patrols in the night mists',
      'Tail a suspect through the Fifth Octant undetected',
      'Conceal an obsidian dagger inside your mistcloak',
    ],
    typicalUse: 'Opposed by enemy Perception or Passive Spiritual Defense when sneaking.',
  },
  {
    id: 'thievery',
    name: 'Thievery',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    shortDesc: 'Lockpicking, sleight of hand, disabling traps, and pickpocketing.',
    beginnerExamples: [
      'Pick the lock on a High House safe during a ball',
      'Plant a forged ledger without being noticed',
      'Disarm a tripwire guarding a Set smuggling stash',
    ],
    typicalUse: 'Essential for skaa heist crews, spies, infiltrators, and grifters.',
  },

  // ==========================================================================
  // COGNITIVE REALM (Intellect & Willpower)
  // ==========================================================================
  {
    id: 'crafting',
    name: 'Crafting',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    shortDesc: 'Building, repairing, alloying metals, and prototyping firearms or gear.',
    beginnerExamples: [
      'Brew pure Allomantic metal vials or forge a metalmind',
      'Modify a revolver with custom aluminum-jacketed rounds',
      'Repair a damaged Malwish airship engine',
    ],
    typicalUse: 'Used during downtime and endeavors to build, repair, or invent specialized gear.',
  },
  {
    id: 'deduction',
    name: 'Deduction',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    shortDesc: 'Investigating clues, solving puzzles, forensics, and connecting dots.',
    beginnerExamples: [
      'Analyze bullet trajectories and ash prints at a crime scene',
      'Spot the forged signature on a Canton trade contract',
      'Deduce which metal an enemy assassin was burning',
    ],
    typicalUse: 'Core skill for Investigators, detectives, constables, and Strategists.',
  },
  {
    id: 'discipline',
    name: 'Discipline',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    shortDesc: 'Mental composure, resisting fear, pain, and emotional manipulation.',
    beginnerExamples: [
      'Keep your cool when a Rioter tries to inflame your anger',
      'Resist torture, intimidation, or terrifying Steel Inquisitors',
      'Maintain focus while wounded or outnumbered',
    ],
    typicalUse: 'Guards your mind against mental pressure, interrogation, and panic.',
  },
  {
    id: 'intimidation',
    name: 'Intimidation',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    shortDesc: 'Coercing, threatening, or projecting unshakable authority.',
    beginnerExamples: [
      'Face down a gang of street thugs without drawing steel',
      'Interrogate a captured informant until they talk',
      'Make a rival noble blink first at a tense negotiation',
    ],
    typicalUse: 'Usually tested against a target’s Cognitive or Spiritual Defense.',
  },
  {
    id: 'lore',
    name: 'Lore',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    shortDesc: 'History, Metallic Arts theory, religion, politics, and academic study.',
    beginnerExamples: [
      'Recall obscure Terris prophecies or pre-Ascension history',
      'Identify the alloy ratios of rare Era 2 metals',
      'Know the rivalries among Luthadel’s Great Houses',
    ],
    typicalUse: 'Combine with relevant Expertises to automatically know facts or test obscure knowledge.',
  },
  {
    id: 'medicine',
    name: 'Medicine',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    shortDesc: 'Treating wounds, stabilizing dying allies, diagnosing poisons & injuries.',
    beginnerExamples: [
      'Patch up a gunshot wound in the middle of a firefight',
      'Stabilize an unconscious ally at 0 Health',
      'Identify metal poisoning or Hemalurgic trauma',
    ],
    typicalUse: 'Critical in Mistborn where magical healing (outside Bloodmakers) is rare!',
  },

  // ==========================================================================
  // SPIRITUAL REALM (Awareness & Presence)
  // ==========================================================================
  {
    id: 'deception',
    name: 'Deception',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    shortDesc: 'Lying convincingly, disguises, bluffs, and social misdirection.',
    beginnerExamples: [
      'Bluff your way past noble house guards in stolen livery',
      'Maintain a Kandra identity under close scrutiny',
      'Run a long con on a corrupt Elendel senator',
    ],
    typicalUse: 'Core skill for Thieves, Grifters, Spies, and Kandra impersonators.',
  },
  {
    id: 'insight',
    name: 'Insight',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    shortDesc: 'Reading motives, sensing lies, and noticing emotional manipulation.',
    beginnerExamples: [
      'Sense when someone is lying during a ballroom negotiation',
      'Realize a Soother is quietly dampening the room’s morale',
      'Read an opponent’s intent right before they strike',
    ],
    typicalUse: 'Your emotional radar — essential for conversations and spotting Rioters/Soothers.',
  },
  {
    id: 'leadership',
    name: 'Leadership',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    shortDesc: 'Inspiring allies, coordinating a crew, and rallying crowds.',
    beginnerExamples: [
      'Coordinate a multi-team heist with split-second timing',
      'Rally frightened skaa workers into standing their ground',
      'Issue battlefield commands that sharpen allies’ tactics',
    ],
    typicalUse: 'Powers Leader talents, tactical coordination, and inspiring speeches.',
  },
  {
    id: 'perception',
    name: 'Perception',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    shortDesc: 'Spotting hidden threats, tracking details, and acute alertness.',
    beginnerExamples: [
      'Spot a Coinshot silhouette perched on a misty spire',
      'Hear footsteps approaching through a dark tunnel',
      'Notice the faint glint of a concealed Hemalurgic spike',
    ],
    typicalUse: 'Used to avoid ambushes, search rooms, and spot hidden enemies.',
  },
  {
    id: 'persuasion',
    name: 'Persuasion',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    shortDesc: 'Diplomacy, charm, bargaining, and winning genuine trust.',
    beginnerExamples: [
      'Convince a skeptical House lord to fund your rebellion',
      'Talk a Roughs outlaw into laying down their gun',
      'Negotiate a better price on rare electrum vials',
    ],
    typicalUse: 'Your primary honest influence skill in Conversation scenes.',
  },
  {
    id: 'survival',
    name: 'Survival',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    shortDesc: 'Tracking, wilderness navigation, ashfall endurance, and handling animals.',
    beginnerExamples: [
      'Track bandits across the ash-choked wastes or the Roughs',
      'Find safe shelter before a lethal ash storm hits',
      'Navigate without landmarks through dense Scadrial mists',
    ],
    typicalUse: 'Governs overland travel, tracking quarries, and surviving harsh terrain.',
  },
];

export const INVESTED_SKILLS: Record<'allomancy' | 'feruchemy', SkillDefinition> = {
  allomancy: {
    id: 'allomancy',
    name: 'Allomancy',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Burning ingested metals to channel Preservation’s Investiture.',
    beginnerExamples: [
      'Steelpush coins at lethal velocity or soar through the mists',
      'Ironpull a gun out of an adversary’s hands',
      'Riot fear or Soothe suspicion across a crowded hall',
    ],
    typicalUse: 'Uses Willpower (WIL). Unlocked when taking Misting, Mistborn, or Twinborn.',
  },
  feruchemy: {
    id: 'feruchemy',
    name: 'Feruchemy',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Storing personal traits in worn metalminds and tapping them later.',
    beginnerExamples: [
      'Store physical speed during downtime, then tap it for lightning reflexes',
      'Tap a goldmind to knit gunshot wounds in seconds',
      'Store weight to glide softly, then tap heavy weight to anchor a Steelpush',
    ],
    typicalUse: 'Uses Intellect (INT). Unlocked when taking Ferring, Feruchemist, or Twinborn.',
  },
};

export const ALL_SKILLS_MAP: Record<string, SkillDefinition> = Object.fromEntries([
  ...CORE_SKILLS.map((s) => [s.id, s]),
  ['allomancy', INVESTED_SKILLS.allomancy],
  ['feruchemy', INVESTED_SKILLS.feruchemy],
]);

export const SKILLS_BY_REALM: Record<Realm, SkillDefinition[]> = {
  physical: CORE_SKILLS.filter((s) => s.realm === 'physical'),
  cognitive: CORE_SKILLS.filter((s) => s.realm === 'cognitive'),
  spiritual: CORE_SKILLS.filter((s) => s.realm === 'spiritual'),
};

export const DIFFICULTY_LADDER = [
  { dc: 5, label: 'Trivial', desc: 'Routine task under minor pressure.' },
  { dc: 10, label: 'Easy', desc: 'Simple task for someone trained.' },
  { dc: 15, label: 'Moderate', desc: 'Standard heroic challenge — the most common DC.' },
  { dc: 20, label: 'Hard', desc: 'Demanding feat requiring strong skill or teamwork.' },
  { dc: 25, label: 'Formidable', desc: 'Master-level feat pushing human limits.' },
  { dc: 30, label: 'Legendary', desc: 'Mythic accomplishment worthy of Kelsier or Vin.' },
];
