import { CultureDefinition } from '../types';

export const STORMLIGHT_CULTURES: CultureDefinition[] = [
  {
    id: 'alethi',
    name: 'Alethi',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Alethkar & Shattered Plains',
    description:
      'Proud martial Vorin kingdom of Highprinces, strict lighteyes/darkeyes castes, bridge crews, Shard-dueling arenas, and disciplined battlefield tradition.',
    exampleNames: ['Kaladin', 'Dalinar', 'Adolin', 'Jasnah', 'Navani', 'Teft', 'Lopen', 'Lyn'],
    roleplayTip: 'You know Vorin etiquette, safehand customs, military ranks, and the rivalries of the ten Highprinces.',
  },
  {
    id: 'azish',
    name: 'Azish',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Azir & the Makabaki Empire',
    description:
      'Methodical empire of written law, petitions, essays, and meritocratic governance where a skilled bureaucrat can topple generals with the right stamped form.',
    exampleNames: ['Yanagawn', 'Noura', 'Sigzil', 'Gawx', 'Lift', 'Talik'],
    roleplayTip: 'You navigate treaties, legal contracts, petitions, and scholarly bureaucracy effortlessly.',
  },
  {
    id: 'herdazian',
    name: 'Herdazian',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Herdaz',
    description:
      'Warm, resilient borderland folk famed for sprawling cousin networks, crystalline fingernails, chouta street food, and stubborn guerrilla grit.',
    exampleNames: ['Lopen', 'Huio', 'Punio', 'Dieno', 'Mink'],
    roleplayTip: 'You always seem to know a cousin in the next town and keep spirits bright under fire.',
  },
  {
    id: 'listener',
    name: 'Listener / Singer',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Shattered Plains & Free Singer Enclaves',
    description:
      'Song-bearing Singers who broke free of ancient gods, communicating through the Rhythms of Roshar and preserving ancestral songs of courage and form.',
    exampleNames: ['Venli', 'Eshonai', 'Rlain', 'Thude', 'Jaxlim', 'Leshwi'],
    roleplayTip: 'Speak with tonal Rhythms (Resolve, Peace, Craving, Skepticism) and understand Singer form traditions.',
  },
  {
    id: 'kharbranthian',
    name: 'Kharbranthian',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Kharbranth (City of Bells)',
    description:
      'Cosmopolitan coastal sanctuary housing the Palanaeum (Roshar’s greatest library), famed hospitals, surgeons, and scholars of every discipline.',
    exampleNames: ['Taravangian', 'Kharbranthi', 'Malata', 'Dova', 'Yalb'],
    roleplayTip: 'You know academic networks, medical clinics, rare archives, and discreet coastal politics.',
  },
  {
    id: 'thaylen',
    name: 'Thaylen',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Thaylenah',
    description:
      'Seafaring merchant powerhouse known for soaring trade ships, dramatic long eyebrows, banking guilds, and daring maritime expeditions.',
    exampleNames: ['Rysn', 'Vstim', 'Fen', 'Kmakl', 'Tvlakv', 'Yalb'],
    roleplayTip: 'You spot bad bargains instantly, know gemstone valuation, and read storm-tide charts.',
  },
  {
    id: 'veden',
    name: 'Veden',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Jah Keved',
    description:
      'Vorin sister-kingdom to Alethkar known for scheming noble estates, civil intrigue, vibrant red hair, and refined artistic courts.',
    exampleNames: ['Shallan', 'Helaran', 'Nan Balat', 'Redin', 'Vamah'],
    roleplayTip: 'You read subtle noble intrigue, veiled insults, and courtly alliances like an open folio.',
  },
  {
    id: 'unkalaki',
    name: 'Unkalaki (Horneater)',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'The Horneater Peaks',
    description:
      'Tall, hardy highland folk who live near volcanic hot springs and Cultivation’s Perpendicularity — able to sense spren and cook legendary stew.',
    exampleNames: ['Rock (Numuhukumakiaki’aialunamor)', 'Cord', 'Tuaka', 'Lunamor'],
    roleplayTip: 'You respect the Peaks, see spren more vividly than lowlanders, and value bold hospitality.',
  },
  {
    id: 'reshi',
    name: 'Reshi',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'The Reshi Isles',
    description:
      'Free-spirited tropical islanders who build villages atop colossal migrating greatshell tai-na islands and reject rigid mainland castes.',
    exampleNames: ['Ral-na', 'Kaza', 'Talik', 'Nila'],
    roleplayTip: 'You thrive on coastal survival, nimble climbing, and breezy anti-authoritarian wit.',
  },
  {
    id: 'shin',
    name: 'Shin',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Shinovar',
    description:
      'Sheltered western valley of soil, grass, and gentle rain where farmers hold the highest honor and soldiers are viewed with solemn pity.',
    exampleNames: ['Szeth', 'Neturo', 'Nale-trained', 'Rishi'],
    roleplayTip: 'You find walking on bare stone unsettling, revere growing things, and follow strict personal oaths.',
  },
  {
    id: 'iriali',
    name: 'Iriali',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Iri & Rira',
    description:
      'Golden-haired followers of the Long Trail who believe every soul is part of the One seeking diverse life experiences across worlds.',
    exampleNames: ['Evi', 'Ym', 'Zu', 'Arclo'],
    roleplayTip: 'You embrace curiosity, art, bold novelty, and philosophical openness.',
  },
  {
    id: 'natan',
    name: 'Natan',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'New Natanan & the Frostlands',
    description:
      'Pale blue-skinned eastern folk descended from ancient Siah Aimian heritage, living on storm-scoured coasts and shadowed ruins.',
    exampleNames: ['Natan', 'Ais', 'Bav', 'Siah'],
    roleplayTip: 'You read storm patterns well and know forgotten histories of the eastern coast.',
  },
  {
    id: 'wayfarer',
    name: 'Wayfarer / Worldhopper',
    eras: ['war_of_reckoning', 'true_desolation', 'custom'],
    region: 'Trade Roads, Caravans & Shadesmar',
    description:
      'Nomads, caravan guards, ardent wanderers, or subtle Cosmere worldhoppers who call no single kingdom home.',
    exampleNames: ['Wit', 'Azure', 'Zahel', 'Felt', 'Axies'],
    roleplayTip: 'You blend across borders easily, spot hidden outsiders, and carry eclectic Cosmere wisdom.',
  },
];

export const STORMLIGHT_EXPERTISE_SUGGESTIONS: {
  category: 'weapon' | 'armor' | 'utility' | 'specialty';
  name: string;
  notes: string;
}[] = [
  { category: 'weapon', name: 'Spears & Polearms', notes: 'Unlocks Reach / Defensive Expert Traits on spears & halberds.' },
  { category: 'weapon', name: 'Sideswords & Longswords', notes: 'Unlocks Quickdraw / Defensive traits on classic Roshar blades.' },
  { category: 'weapon', name: 'Shardblades', notes: 'Mastery over Deadeye or Radiant Shardblades and dueling stances.' },
  { category: 'weapon', name: 'Bows & Grandbows', notes: 'Unlocks Deadly / Long-Range precision on bows.' },
  { category: 'weapon', name: 'Painrials & Fabrial Arms', notes: 'Expert control of light fabrial weaponry.' },
  { category: 'armor', name: 'Leather & Carapace Armor', notes: 'Unlocks Presentable trait — wear armor smoothly in court.' },
  { category: 'armor', name: 'Chainmail & Breastplate', notes: 'Reduces Cumbersome requirements and unlocks Presentable.' },
  { category: 'armor', name: 'Half-Shards & Plate', notes: 'Mastery over Shard-blocking shields and heavy armor.' },
  { category: 'utility', name: 'Fabrial Crafting (Artifabrian)', notes: 'Craft, modify, and repair Spanreeds, Painrials, and Augmenters.' },
  { category: 'utility', name: 'Battlefield Surgery', notes: 'Treat vicious injuries and stabilize wounded bridge crews.' },
  { category: 'utility', name: 'Vorin Glyphs & Women’s Script', notes: 'Read and write both script systems and military shorthand.' },
  { category: 'utility', name: 'Highstorm Navigation', notes: 'Predict stormwalls, find lairs, and track across chasms.' },
  { category: 'utility', name: 'Gemstone Appraisal & Soulcasting', notes: 'Evaluate sphere purity, cuts, and Ten Essences.' },
  { category: 'specialty', name: 'Shadesmar & Spren Lore', notes: 'Identify spren species, Cognitive geography, and Shadesmar customs.' },
];
