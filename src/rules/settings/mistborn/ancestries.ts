import { AncestryDefinition, EraDefinition, TalentDefinition } from '../types';

export const MISTBORN_ERAS: EraDefinition[] = [
  {
    id: 'era1',
    name: 'Era 1: The Final Empire',
    subtitle: 'Ash, Mists, Heists & Rebellion',
    timeframe: 'The Lord Ruler’s Thousand-Year Reign',
    vibe: 'Dark gothic fantasy, stealth heists, noble ballroom intrigue, and skaa revolution.',
    description:
      'Red sun, falling ash, and swirling night mists. Noble houses guard pure Allomantic bloodlines, oppressed skaa plot rebellions in secret safehouses, and legendary full Mistborn and Terris Feruchemists walk the shadows — hunted by Steel Inquisitors.',
    availableMetalbornPaths: ['misting', 'mistborn', 'feruchemist'],
    canonAncestries: ['human', 'kandra'],
  },
  {
    id: 'era2',
    name: 'Era 2: The Elendel Basin',
    subtitle: 'Pulp Adventure, Railroads & Gunfights',
    timeframe: '300+ Years After the Catacendre',
    vibe: 'Gaslamp western, mystery conspiracies, firearms, airships, and clever Twinborn combos.',
    description:
      'Under Harmony’s watchful gaze, Elendel bustles with electric lights, newspapers, and revolvers while outlaws ride the Roughs and Malwish airships arrive from the south. Full Mistborn are legend — instead, specialized Mistings, Ferrings, and rare Twinborn reign.',
    availableMetalbornPaths: ['misting', 'ferring', 'twinborn'],
    canonAncestries: ['human', 'kandra', 'koloss_blooded'],
  },
  {
    id: 'custom',
    name: 'Open Scadrial (All Eras)',
    subtitle: 'No Era Locks — Mix Anything',
    timeframe: 'Custom Campaign / Worldhopper Table',
    vibe: 'Complete freedom to combine Era 1 Mistborn & Feruchemists with Era 2 Twinborn, Firearms, and Koloss-Blooded.',
    description:
      'Unlocks every ancestry, culture, heroic specialty, Metalborn path, metal, and piece of gear across both Mistborn eras for custom tables or cross-era campaigns like Mistborn Legacy.',
    availableMetalbornPaths: ['misting', 'mistborn', 'feruchemist', 'ferring', 'twinborn'],
    canonAncestries: ['human', 'kandra', 'koloss_blooded'],
  },
];

export const MISTBORN_ANCESTRIES: AncestryDefinition[] = [
  {
    id: 'human',
    name: 'Human',
    tagline: 'Versatile, driven, and the inheritors of the Metallic Arts.',
    description:
      'Whether skaa rebel, Luthadel highborn, Terris scholar, Elendel constable, or Southern Malwish engineer, Scadrian humans define the world’s history. Their sheer adaptability grants a bonus Heroic Path talent right at 1st level and at every new Tier.',
    beginnerNote:
      'Best default for beginners! You get 12 Attribute points and an immediate Bonus Heroic Talent at Level 1 so you can mix a Metalborn Path with a Heroic Path right away.',
    attributePointBudget: 12,
    canTakeMetalbornPath: true,
    canonEras: ['era1', 'era2', 'custom'],
    startingTalents: [],
    grantsFreeHeroicTalentAtLv1: true,
  },
  {
    id: 'kandra',
    name: 'Kandra',
    tagline: 'Immortal shapeshifting spies granted sapience by two Blessings.',
    description:
      'Created from mistwraiths using two Hemalurgic spikes known as Blessings, kandra digest bones and mimic any humanoid (or, with training, beast) with uncanny accuracy. In Era 1 they serve under strict Contracts; in Era 2 many act freely as detectives, agents of Harmony, or independent investigators.',
    beginnerNote:
      'Unique advanced ancestry! You distribute 6 Attribute points (prioritize Intellect, Willpower, and Presence) plus choose 1 powerful Kandra Blessing. While disguised, your body determines STR/SPD/AWA. Note: Kandra cannot take Metalborn Paths.',
    attributePointBudget: 6,
    canTakeMetalbornPath: false,
    canonEras: ['era1', 'era2', 'custom'],
    startingTalents: ['natural_form', 'kandra_disguise'],
    grantsFreeHeroicTalentAtLv1: false,
    ancestryTalentTreeId: 'ancestry_kandra',
  },
  {
    id: 'koloss_blooded',
    name: 'Koloss-Blooded',
    tagline: 'Towering descendants of the koloss with fierce stamina and strength.',
    description:
      'After the Catacendre, Harmony reshaped the koloss into a free, reproducing people in the Roughs. Koloss-blooded have blue-grey skin, imposing frames, and legendary endurance — able to raise Strength 1 point higher than normal limits.',
    beginnerNote:
      'Awesome for bruisers, bodyguards, or surprising Metalborn! You get 12 Attribute points, can start with up to 4 Strength (always +1 max Strength cap), and begin with Koloss Stamina for bonus Health.',
    attributePointBudget: 12,
    maxAttributeBonus: { strength: 1 },
    canTakeMetalbornPath: true,
    canonEras: ['era2', 'custom'],
    startingTalents: ['koloss_stamina'],
    grantsFreeHeroicTalentAtLv1: false,
    ancestryTalentTreeId: 'ancestry_koloss',
  },
];

export const ANCESTRY_TALENTS: TalentDefinition[] = [
  // Kandra Tree
  {
    id: 'natural_form',
    name: 'Natural Form',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    isKeyTalent: true,
    actionCost: 'passive',
    prerequisites: { ancestry: ['kandra'] },
    summary: 'Translucent, boneless mistwraith physiology resistant to mortal vulnerabilities.',
    rules:
      'You do not need to breathe, are immune to mundane poison and disease, and can squeeze through narrow gaps in your natural boneless form. You use your base attributes in Natural Form and carry two Blessing spikes.',
    beginnerTip: 'Always active automatically for Kandra characters.',
  },
  {
    id: 'kandra_disguise',
    name: 'Kandra Disguise',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    isKeyTalent: true,
    actionCost: 'special',
    prerequisites: { ancestry: ['kandra'] },
    summary: 'Assume a digested humanoid body, adopting its STR, SPD, and AWA while keeping your mind.',
    rules:
      'While wearing a set of bones (True Body or acquired frame), your Strength, Speed, and Awareness become those of the disguise body (a typical commoner has STR 0, SPD 1, AWA 1), while your Intellect, Willpower, Presence, and Blessing remain unchanged. Gain Advantage on Deception tests to impersonate that person.',
    beginnerTip: 'Toggle your active disguise body right from the Live Play Sheet!',
  },
  {
    id: 'malleable_flesh',
    name: 'Malleable Flesh',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    actionCost: '1',
    prerequisites: { ancestry: ['kandra'], talents: ['kandra_disguise'] },
    summary: 'Shift facial features, stash small gear inside your body, or slip restraints.',
    rules:
      'Spend 1 Focus to subtly alter your voice, height, or facial appearance without changing bones, conceal a Light object inside your flesh, or gain Advantage on tests to escape Grapples and bindings.',
  },
  {
    id: 'rapid_regeneration',
    name: 'Kandra Flesh-Knit',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    actionCost: '2',
    prerequisites: { ancestry: ['kandra'], talents: ['malleable_flesh'], level: 3 },
    summary: 'Spend Focus to reknit torn muscle and shrug off grievous physical wounds.',
    rules:
      'Spend 2 Focus to immediately roll your Recovery Die + Willpower and regain that much Health. When reduced to 0 Health by physical damage, you gain Advantage on Injury rolls.',
  },
  {
    id: 'distasteful_form',
    name: 'Distasteful Form',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    actionCost: 'special',
    prerequisites: {
      ancestry: ['kandra'],
      talents: ['malleable_flesh'],
      skills: [{ skill: 'medicine', rank: 3 }],
    },
    summary: 'Mimic Small or Medium animals (such as wolfhounds!) like TenSoon.',
    rules:
      'You can replicate non-humanoid animal frames of Small to Medium size (such as a hound, mountain lion, or horse frame), adopting that creature’s movement rate, natural weapons, and keen senses.',
  },
  {
    id: 'extra_musculature',
    name: 'Combat Mass',
    treeId: 'ancestry_kandra',
    treeName: 'Kandra Ancestry',
    category: 'ancestry',
    actionCost: '1',
    prerequisites: { ancestry: ['kandra'], talents: ['rapid_regeneration'], level: 6 },
    summary: 'Pack extra muscle mass onto your frame for +1 Strength, +1 Speed, and +1 Deflect.',
    rules:
      'Spend 2 Focus to reinforce your disguise’s muscle density for the scene: gain Enhanced [+1 Strength], Enhanced [+1 Speed], and +1 Deflect against impact and keen damage.',
  },

  // Koloss-Blooded Tree
  {
    id: 'koloss_stamina',
    name: 'Koloss Stamina',
    treeId: 'ancestry_koloss',
    treeName: 'Koloss-Blooded Ancestry',
    category: 'ancestry',
    isKeyTalent: true,
    actionCost: 'passive',
    prerequisites: { ancestry: ['koloss_blooded'] },
    summary: 'Bonus Max Health (+2 per Tier) and +1 higher maximum Strength cap.',
    rules:
      'Your maximum Strength cap is always 1 higher than normal (4 at Level 1, up to 6 at Tier 3+). You also gain +2 Maximum Health per Tier of Play (+2 at Tier 1, +4 at Tier 2, +6 at Tier 3, +8 at Tier 4).',
    beginnerTip: 'Automatically calculated into your Health and Strength cap!',
  },
  {
    id: 'imposing_frame',
    name: 'Imposing Frame',
    treeId: 'ancestry_koloss',
    treeName: 'Koloss-Blooded Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['koloss_blooded'], talents: ['koloss_stamina'] },
    summary: 'Double carrying capacity and Advantage when Intimidating smaller foes.',
    rules:
      'You count as one size larger for Lifting/Carrying Capacity and resisting Shoves or Grapples. Gain Advantage on Intimidation tests against Medium or smaller creatures when leaning on your physical presence.',
  },
  {
    id: 'koloss_fury',
    name: 'Blood of the Tribes',
    treeId: 'ancestry_koloss',
    treeName: 'Koloss-Blooded Ancestry',
    category: 'ancestry',
    actionCost: '1',
    prerequisites: { ancestry: ['koloss_blooded'], talents: ['koloss_stamina'], level: 3 },
    summary: 'Tap ancestral fury to surge through pain and hit harder.',
    rules:
      'Spend 1 Focus to enter a fierce battle focus until the end of your next turn: ignore Exhausted penalties on physical tests and add +2 impact damage to your melee Strikes.',
  },
  {
    id: 'thick_hide',
    name: 'Iron-Tough Hide',
    treeId: 'ancestry_koloss',
    treeName: 'Koloss-Blooded Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['koloss_blooded'], talents: ['imposing_frame'], level: 6 },
    summary: 'Natural +1 Deflect and resilience against severe injuries.',
    rules:
      'Your dense frame grants +1 permanent Deflect (stacks with armor) and Advantage on rolls to resist Flesh Wounds or Shallow Injuries.',
  },
];
