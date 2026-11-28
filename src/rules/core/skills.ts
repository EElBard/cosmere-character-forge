import { AttributeKey, CoreSkillId, Realm, SurgeId } from './types';

export interface SkillDefinition {
  id: CoreSkillId | 'allomancy' | 'feruchemy' | SurgeId;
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

export const SURGE_SKILLS: Record<SurgeId, SkillDefinition> = {
  // PHYSICAL SURGES
  tension: {
    id: 'tension',
    name: 'Tension',
    attribute: 'strength',
    attributeShort: 'STR',
    realm: 'physical',
    isInvested: true,
    shortDesc: 'Alter the rigidity of objects — turn cloth into steel shields or soften armor.',
    beginnerExamples: [
      'Harden a cloak into an unbreakable barrier against arrows',
      'Turn a rope into a rigid bridge or weapon',
      'Soften an enemy’s stone barricade or stiffen loose sand',
    ],
    typicalUse: 'Uses Strength (STR). Wielded by Stonewards and Bondsmiths.',
  },
  abrasion: {
    id: 'abrasion',
    name: 'Abrasion',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    isInvested: true,
    shortDesc: 'Eliminate or heighten friction — skate effortlessly across battlefields or slick weapons.',
    beginnerExamples: [
      'Glide across stone floors at blistering speed without slowing',
      'Slip free from restraints or grapples effortlessly',
      'Remove friction beneath a charging foe to send them sprawling',
    ],
    typicalUse: 'Uses Speed (SPD). Wielded by Dustbringers and Edgedancers.',
  },

  // COGNITIVE SURGES
  division: {
    id: 'division',
    name: 'Division',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Unbind matter — ignite, corrode, decay, and shatter stone, armor, or foes.',
    beginnerExamples: [
      'Turn a locked iron gate to crumbling rust with a touch',
      'Unleash searing decay against an enemy in melee or range',
      'Burn patterns through barricades and siege defenses',
    ],
    typicalUse: 'Uses Intellect (INT). Wielded by Skybreakers and Dustbringers.',
  },
  transportation: {
    id: 'transportation',
    name: 'Transportation',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Peer into Shadesmar, blink across short gaps, and eventually cross between Realms.',
    beginnerExamples: [
      'Peer into the Cognitive Realm to detect hidden spren or souls',
      'Step across short distances through Shadesmar to bypass walls',
      'Open an Elsegate to transport allies between Physical and Cognitive Realms',
    ],
    typicalUse: 'Uses Intellect (INT). Wielded by Elsecallers and Willshapers.',
  },
  cohesion: {
    id: 'cohesion',
    name: 'Cohesion',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Shape solid stone like wet clay — raise cover, sink foes, or pass through rock.',
    beginnerExamples: [
      'Mold a stone parapet for instant cover during an arrow volley',
      'Liquefy rock under an adversary’s boots to restrain them',
      'Part a stone prison wall cleanly without leaving a crack',
    ],
    typicalUse: 'Uses Willpower (WIL). Wielded by Willshapers and Stonewards.',
  },
  transformation: {
    id: 'transformation',
    name: 'Transformation',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    isInvested: true,
    shortDesc: 'Soulcast objects into one of the Ten Essences — air, smoke, fire, crystal, flesh, or stone.',
    beginnerExamples: [
      'Soulcast a wall of wood into harmless smoke to breach a stronghold',
      'Turn stone rubble into breathable air, food, or roaring flame',
      'Persuade an enemy’s weapon or shield into brittle glass or crystal',
    ],
    typicalUse: 'Uses Willpower (WIL). Wielded by Lightweavers and Elsecallers.',
  },

  // SPIRITUAL SURGES
  gravitation: {
    id: 'gravitation',
    name: 'Gravitation',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    isInvested: true,
    shortDesc: 'Redirect gravity with Lashings — soar through the skies or launch foes skyward.',
    beginnerExamples: [
      'Lash yourself upward to fly across chasms on the Shattered Plains',
      'Walk effortlessly along walls and ceilings during an infiltration',
      'Lash a heavy boulder or charging enemy straight into the sky',
    ],
    typicalUse: 'Uses Awareness (AWA). Wielded by Windrunners and Skybreakers.',
  },
  progression: {
    id: 'progression',
    name: 'Progression',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    isInvested: true,
    shortDesc: 'Channel Regrowth to heal wounds and injuries, or accelerate plant growth instantaneously.',
    beginnerExamples: [
      'Mend a dying comrade’s vicious injury in seconds with Regrowth',
      'Sprout grasping vines from a seed to entangle pursuing foes',
      'Restore a withered orchard or grow cover on barren rock',
    ],
    typicalUse: 'Uses Awareness (AWA). Wielded by Edgedancers and Truthwatchers.',
  },
  adhesion: {
    id: 'adhesion',
    name: 'Adhesion',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    isInvested: true,
    shortDesc: 'Bind objects together with Full Lashings, deflect arrows with Reverse Lashings, or forge Spiritual bonds.',
    beginnerExamples: [
      'Glue a foe’s boots or weapons fast to the stone floor',
      'Use a Reverse Lashing on your shield to pull enemy arrows off-course',
      'Create a vacuum seal or forge temporary Spiritual Connection',
    ],
    typicalUse: 'Uses Presence (PRE). Wielded by Windrunners and Bondsmiths.',
  },
  illumination: {
    id: 'illumination',
    name: 'Illumination',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    isInvested: true,
    shortDesc: 'Weave lifelike illusions of sight and sound — disguises, decoys, maps, and distractions.',
    beginnerExamples: [
      'Adopt a flawless Lightwoven disguise to infiltrate a Highprince’s tent',
      'Project a roaring chasmfiend decoy to scatter enemy scouts',
      'Craft glowing 3D tactical battle maps or muffle your party’s footsteps',
    ],
    typicalUse: 'Uses Presence (PRE). Wielded by Lightweavers and Truthwatchers.',
  },
};

export const SURGE_SKILLS_LIST: SkillDefinition[] = Object.values(SURGE_SKILLS);

export const ALL_SKILLS_MAP: Record<string, SkillDefinition> = Object.fromEntries([
  ...CORE_SKILLS.map((s) => [s.id, s]),
  ['allomancy', INVESTED_SKILLS.allomancy],
  ['feruchemy', INVESTED_SKILLS.feruchemy],
  ...SURGE_SKILLS_LIST.map((s) => [s.id, s]),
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
  { dc: 30, label: 'Legendary', desc: 'Mythic accomplishment worthy of Kelsier or Kaladin.' },
];
