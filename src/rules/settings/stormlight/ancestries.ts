import { AncestryDefinition, EraDefinition, TalentDefinition } from '../types';

export const STORMLIGHT_ERAS: EraDefinition[] = [
  {
    id: 'war_of_reckoning',
    name: 'War of Reckoning (Shattered Plains)',
    subtitle: 'Highprince Warcamps, Bridge Crews & First Returning Radiants',
    timeframe: '1173–1174 (The Way of Kings & Words of Radiance)',
    vibe: 'Gritty warcamp intrigue, chasm dives, dueling arenas, and secret spren bonds awakening across Roshar.',
    description:
      'The classic entry era of the Stormlight Handbook: Alethi Highprinces clash with the Listeners on the Shattered Plains while scholars in Kharbranth and spies across Jah Keved race to uncover the returning Desolation.',
    availableMetalbornPaths: [],
    canonAncestries: ['human', 'singer'],
  },
  {
    id: 'true_desolation',
    name: 'The True Desolation (Urithiru)',
    subtitle: 'Knights Radiant Reborn, Awakened Singers & Fabrial War',
    timeframe: '1174–1175 (Oathbringer, Rhythm of War & Wind and Truth)',
    vibe: 'Tower-city Urithiru, sky-battles above highstorms, Coalition diplomacy, Oathgates, and Regals/Fused.',
    description:
      'The Everstorm has swept Roshar, awakening Singers to new Forms and rallying all ten Radiant Orders to Urithiru. Ideal for mid-to-high tier Radiant and Regal campaigns!',
    availableMetalbornPaths: [],
    canonAncestries: ['human', 'singer'],
  },
  {
    id: 'custom',
    name: 'Open Roshar / Worldhopper',
    subtitle: 'Unrestricted Stormlight & Cosmere Options',
    timeframe: 'Any Rosharan Epoch or Shadesmar Expedition',
    vibe: 'Mix any Radiant Order, Singer Form of Power, Shard gear, or Worldhopper concept freely.',
    description:
      'Removes campaign-era filters so players and GMs can freely combine any Rosharan cultures, Radiant Orders (including Bondsmith), Forms of Power, and Fabrials.',
    availableMetalbornPaths: [],
    canonAncestries: ['human', 'singer'],
  },
];

export const STORMLIGHT_ANCESTRIES: AncestryDefinition[] = [
  {
    id: 'human',
    name: 'Human',
    tagline: 'Versatile people of Roshar’s kingdoms — bonus Heroic Talent at Level 1.',
    description:
      'From proud Alethi soldiers and Azish bureaucrats to Reshi islanders, Shin farmers, and Thaylen sailors, humans span every corner of Roshar. They begin with an extra Heroic Talent for immediate specialization or multiclassing.',
    beginnerNote:
      'Great for any player! You get 12 Attribute Points and 1 bonus Heroic Talent at Level 1, plus bonus Ancestry Talents at Levels 6, 11, and 16.',
    attributePointBudget: 12,
    canTakeMetalbornPath: false,
    canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
    startingTalents: [],
    grantsFreeHeroicTalentAtLv1: true,
  },
  {
    id: 'singer',
    name: 'Singer',
    tagline: 'Native people of Roshar who hear the Rhythms and bond spren during Highstorms to Change Form.',
    description:
      'With marbled skin, gemhearts, and innate attunement to the Rhythms of Roshar, Singers transform physically and mentally by bonding natural spren during a Highstorm — shifting between nimble scouts, armored Warform soldiers, scholars, envoys, or even Regals in Forms of Power.',
    beginnerNote:
      'You get 12 Attribute Points, automatic Change Form, and choose your starting Form talent! You can switch your active Form live on the character sheet to automatically update your stats and carapace Deflect.',
    attributePointBudget: 12,
    canTakeMetalbornPath: false,
    canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
    startingTalents: ['change_form'],
    grantsFreeHeroicTalentAtLv1: false,
    ancestryTalentTreeId: 'ancestry_singer',
  },
];

export const STORMLIGHT_ANCESTRY_TALENTS: TalentDefinition[] = [
  {
    id: 'change_form',
    name: 'Change Form',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'special',
    prerequisites: { ancestry: ['singer'] },
    summary: 'Bond a spren during a Highstorm (or Everstorm) to adopt any Singer Form you have unlocked.',
    rules:
      'During a Highstorm, you can meditate and attune a Rhythm to draw a willing spren into your gemheart, transforming into Dullform, Mateform, or any Form unlocked by your Singer Form talents. You automatically start with Dullform & Mateform.',
    beginnerTip: 'Pick one of the Singer Form talents (Forms of Resolve, Finesse, or Wisdom) at Level 1 to unlock combat or utility forms immediately!',
  },
  {
    id: 'singer_forms_of_resolve',
    name: 'Forms of Resolve (Warform & Workform)',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['singer'], talents: ['change_form'] },
    summary: 'Unlock Warform (+1 STR, Carapace Deflect 1, chasm leaps) and Workform (+1 WIL, ignore Exhaustion).',
    rules:
      'You can adopt Warform (bond painspren: +1 STR, Deflect 1 carapace, jump up to Movement Rate without Athletics tests) or Workform (bond gravitationspren: +1 WIL, ignore Exhausted penalties, blend in among human cities).',
    beginnerTip: 'The premier frontline and endurance Singer choice — Warform makes you a powerhouse immediately at Level 1!',
  },
  {
    id: 'singer_forms_of_finesse',
    name: 'Forms of Finesse (Nimbleform & Artform)',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['singer'], talents: ['change_form'] },
    summary: 'Unlock Nimbleform (+1 SPD, agile stealth) and Artform (+1 AWA, inspired artistry & crafting).',
    rules:
      'You can adopt Nimbleform (bond windspren: +1 SPD, gain Advantage on Agility/Stealth setups once per scene) or Artform (bond creationspren: +1 AWA, gain Advantage on Crafting and artistic Performance tests).',
    beginnerTip: 'Ideal for Singer Hunters, Agents, Scouts, and Artifabrians.',
  },
  {
    id: 'singer_forms_of_wisdom',
    name: 'Forms of Wisdom (Scholarform & Mediationform)',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['singer'], talents: ['change_form'] },
    summary: 'Unlock Scholarform (+1 INT, keen study) and Mediationform (+1 PRE, diplomatic calm).',
    rules:
      'You can adopt Scholarform (bond logicspren: +1 INT, gain temporary Lore/Deduction expertise while in form) or Mediationform (bond glory/logicspren: +1 PRE, gain Advantage on calming hostile conversations).',
    beginnerTip: 'Perfect for Singer Scholars, Envoys, Leaders, and future Truthwatchers or Elsecallers.',
  },
  {
    id: 'singer_forms_of_unity',
    name: 'Forms of Unity (Envoyform)',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['singer'], level: 3, talents: ['change_form'] },
    summary: 'Unlock Envoyform (+1 INT, +1 PRE, fluent in every Rosharan language).',
    rules:
      'You can adopt Envoyform (+1 Intellect, +1 Presence). While in Envoyform, Spiritual Connection lets you understand and speak any spoken language on Roshar fluently.',
  },
  {
    id: 'singer_forms_of_power',
    name: 'Forms of Power (Stormform, Direform & Nightform)',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'passive',
    prerequisites: { ancestry: ['singer'], level: 6, talents: ['change_form'] },
    summary: 'Become a Regal: unlock Direform (+2 STR, Deflect 2), Stormform (lightning 2d8), and Nightform (prophecy).',
    rules:
      'During the Everstorm (or via GM story approval), bond a Voidspren to access Regal Forms of Power: Direform (+2 STR, Deflect 2), Stormform (+1 STR, +1 SPD, Deflect 1, spend 1 Focus for 60 ft. 2d8 energy lightning Discipline strike), or Nightform (+1 INT, +1 AWA, manipulate Plot Die once per scene).',
  },
  {
    id: 'singer_attune_rhythms',
    name: 'Deep Rhythm Attunement',
    treeId: 'ancestry_singer',
    treeName: 'Singer Ancestry',
    category: 'ancestry',
    actionCost: 'reaction',
    prerequisites: { ancestry: ['singer'], level: 4, talents: ['change_form'] },
    summary: 'Sense emotional intent through Roshar’s Rhythms and resist mental manipulation.',
    rules:
      'As a Reaction (⚡), spend 1 Focus when an enemy targets your Cognitive or Spiritual Defense to gain Advantage on resisting or increase that Defense by +2 until end of turn. You also sense nearby spren and Singers within 30 ft.',
  },
];
