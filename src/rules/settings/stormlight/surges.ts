import { AttributeKey, SurgeId } from '../../core/types';
import { TalentDefinition } from '../types';

export interface SurgeDefinition {
  id: SurgeId;
  name: string;
  attribute: AttributeKey;
  attributeShort: 'STR' | 'SPD' | 'INT' | 'WIL' | 'AWA' | 'PRE';
  realm: 'physical' | 'cognitive' | 'spiritual';
  orders: string[];
  tagline: string;
  basicAction: string;
  description: string;
  talents: TalentDefinition[];
}

function makeSurgeTalents(
  surgeId: SurgeId,
  surgeName: string,
  defs: {
    id: string;
    name: string;
    actionCost: TalentDefinition['actionCost'];
    rankReq: number;
    prev?: string;
    summary: string;
    rules: string;
  }[]
): TalentDefinition[] {
  return defs.map((d) => ({
    id: d.id,
    name: d.name,
    treeId: `surge_${surgeId}`,
    treeName: `Surge: ${surgeName}`,
    category: 'surge',
    actionCost: d.actionCost,
    prerequisites: {
      surge: surgeId,
      skills: [{ skill: surgeId, rank: d.rankReq }],
      talents: d.prev ? [d.prev] : undefined,
    },
    summary: d.summary,
    rules: d.rules,
  }));
}

export const STORMLIGHT_SURGES: SurgeDefinition[] = [
  {
    id: 'adhesion',
    name: 'Adhesion',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    orders: ['Windrunner', 'Bondsmith'],
    tagline: 'Bind objects with Full Lashings, deflect arrows with Reverse Lashings, or forge Spiritual bonds.',
    basicAction: 'Infuse Adhesion (▶, 1+ Inv): Apply a Full Lashing to bind an object or creature’s gear to a surface (Adhesion vs Physical Defense).',
    description:
      'Honor’s truest Surge governs pressure, vacuum, sticking surfaces together, and Spiritual Connection between people.',
    talents: makeSurgeTalents('adhesion', 'Adhesion', [
      {
        id: 'surge_adhesion_binding_strike',
        name: 'Binding Strike',
        actionCost: 'free',
        rankReq: 1,
        summary: 'After hitting with a melee Strike, spend 1 Investiture to bind the foe to the floor or wall.',
        rules:
          'When you hit a target with a melee weapon, spend 1 Investiture to apply a Full Lashing immediately; the target becomes Immobilized until they spend ▶ and succeed on Athletics vs your Spiritual Defense.',
      },
      {
        id: 'surge_adhesion_reverse_lashing',
        name: 'Reverse Lashing',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_adhesion_binding_strike',
        summary: 'Draw incoming projectiles toward a shield or object to protect your squad.',
        rules:
          'Spend ▶ and 1 Investiture to infuse a shield or object within reach. Until the start of your next turn, ranged attacks targeting allies within 15 ft. suffer Disadvantage and veer harmlessly into the lashed object.',
      },
      {
        id: 'surge_adhesion_spiritual_connection',
        name: 'Spiritual Cohesion',
        actionCost: '1',
        rankReq: 3,
        prev: 'surge_adhesion_reverse_lashing',
        summary: 'Bridge language barriers or share Determination with bonded allies.',
        rules:
          'Spend 1 Investiture to speak and understand any nearby creature’s language for 10 minutes, or grant up to 2 allies within 20 ft. the Determined condition.',
      },
      {
        id: 'surge_adhesion_stormwall_seal',
        name: 'Master of Pressure & Vacuum',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_adhesion_spiritual_connection',
        summary: 'Create a roaring vacuum seal or anchor huge enemies to stone.',
        rules:
          'Spend ▶▶ and 2 Investiture to unleash a pressure burst in a 20 ft. radius: foes test Strength vs your Adhesion DC or are knocked Prone, Disoriented, and Immobilized for 1 round.',
      },
    ]),
  },
  {
    id: 'gravitation',
    name: 'Gravitation',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    orders: ['Windrunner', 'Skybreaker'],
    tagline: 'Master Basic Lashings to fly, walk on walls, and launch enemies skyward.',
    basicAction: 'Basic Lashing (▶, 1+ Inv): Redirect gravity for yourself (flying speed = Movement Rate) or a touched target (Gravitation vs Physical Defense).',
    description:
      'Manipulate the pull of Roshar itself — soaring above battlefields, walking across chasm walls, or sending armored foes plummeting upward.',
    talents: makeSurgeTalents('gravitation', 'Gravitation', [
      {
        id: 'surge_gravitation_flying_ace',
        name: 'Graceful Lashing',
        actionCost: 'passive',
        rankReq: 1,
        summary: 'Hover effortlessly, ignore fall damage while holding Stormlight, and fly +10 ft. faster.',
        rules:
          'While you have at least 1 Investiture, you take no falling damage and gain +10 ft. flying speed when Lashed. Changing Lashing direction costs only a Free Action (▷) once per turn.',
      },
      {
        id: 'surge_gravitation_skyward_lashing',
        name: 'Skyward Lashing',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_gravitation_flying_ace',
        summary: 'Lash an enemy straight into the air on a successful melee or Gravitation touch.',
        rules:
          'Spend ▶ and 1 Investiture and test Gravitation vs target’s Physical Defense. On a hit, lash them 30 ft. upward (or sideways into a wall) — dealing 2d6 impact damage on collision and leaving them Prone.',
      },
      {
        id: 'surge_gravitation_multiple_lashings',
        name: 'Multiple Lashings',
        actionCost: '1',
        rankReq: 3,
        prev: 'surge_gravitation_skyward_lashing',
        summary: 'Double or triple-Lash for supersonic flight bursts or crushing weight.',
        rules:
          'Spend 2 Investiture on a Basic Lashing to double your flight speed for the round, OR pin a foe under crushing gravity (Restrained + 2d8 impact damage).',
      },
      {
        id: 'surge_gravitation_squad_flight',
        name: 'Lash the Squad',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_gravitation_multiple_lashings',
        summary: 'Lash up to 4 willing allies into flight simultaneously.',
        rules:
          'Spend ▶▶ and 2 Investiture to grant up to 4 allies within 15 ft. a Basic Lashing (flight speed equal to their Movement Rate) for 1 minute.',
      },
    ]),
  },
  {
    id: 'division',
    name: 'Division',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    orders: ['Skybreaker', 'Dustbringer'],
    tagline: 'Unbind matter — ignite, corrode, decay, and shatter stone, armor, or foes.',
    basicAction: 'Spark of Division (▶, 1+ Inv): Test Division vs Physical Defense to deal 2d6 energy/vital decay damage and corrode non-invested gear.',
    description:
      'The most destructive Surge — unmaking the molecular bonds of stone, wood, steel, and flesh into ash and flame.',
    talents: makeSurgeTalents('division', 'Division', [
      {
        id: 'surge_division_sparking_touch',
        name: 'Sparking Touch',
        actionCost: '1',
        rankReq: 1,
        summary: 'Unleash burning decay in melee or ignite flammable structures (2d6 energy + Afflicted).',
        rules:
          'Spend ▶ and 1 Investiture for a melee Division attack vs Physical Defense dealing 2d6 energy damage + Division modifier. On an Opportunity, target suffers Afflicted (ongoing 1d4 burning).',
      },
      {
        id: 'surge_division_erode_armor',
        name: 'Erode Defenses',
        actionCost: 'free',
        rankReq: 2,
        prev: 'surge_division_sparking_touch',
        summary: 'Decay an enemy’s armor or shield, reducing their Deflect by 2 for the scene.',
        rules:
          'When you hit with Division or a weapon Strike while holding Investiture, spend 1 Investiture to corrode non-Shard armor/shields, reducing the target’s Deflect by 2 (min 0).',
      },
      {
        id: 'surge_division_ranged_blast',
        name: 'Unleashed Ash & Flame',
        actionCost: '2',
        rankReq: 3,
        prev: 'surge_division_erode_armor',
        summary: 'Project Division in a 15 ft. cone or 40 ft. arc dealing 3d6 energy damage.',
        rules:
          'Spend ▶▶ and 2 Investiture to project decaying flames across a 15 ft. cone. Test Division against each target’s Physical Defense; hits deal 3d6 + Division energy damage and shatter non-magical cover.',
      },
      {
        id: 'surge_division_annihilation',
        name: 'Disintegrate',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_division_ranged_blast',
        summary: 'Turn huge stone walls to dust or deal devastating 4d8 decay damage.',
        rules:
          'Spend ▶▶ and 3 Investiture to crumble a 15 ft. cube of non-invested matter to ash instantly, or strike a single foe for 4d8 + Division energy damage (ignores non-Shard deflect).',
      },
    ]),
  },
  {
    id: 'abrasion',
    name: 'Abrasion',
    attribute: 'speed',
    attributeShort: 'SPD',
    realm: 'physical',
    orders: ['Dustbringer', 'Edgedancer'],
    tagline: 'Become slick as oiled glass — skate effortlessly across combat and slip every grapple.',
    basicAction: 'Slick (▶, 1 Inv): Eliminate friction on yourself (+15 ft. movement, ignore difficult terrain & grapples) or a surface (Abrasion vs Physical Defense to trip foes).',
    description:
      'Control frictional force with blinding speed and acrobatic grace — turning every battlefield into an ice rink.',
    talents: makeSurgeTalents('abrasion', 'Abrasion', [
      {
        id: 'surge_abrasion_skate',
        name: 'Frictionless Skate',
        actionCost: 'free',
        rankReq: 1,
        summary: 'Spend 1 Investiture as a Free Action to glide +15 ft., ignore difficult terrain, and escape grapples.',
        rules:
          'Spend ▷ and 1 Investiture to become frictionless until end of turn: +15 ft. Movement Rate, automatically escape Restrained/grappled states, and do not provoke Reactive Strikes.',
      },
      {
        id: 'surge_abrasion_slick_ground',
        name: 'Slick the Floor',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_abrasion_skate',
        summary: 'Create a 15 ft. frictionless zone knocking foes Prone or disarming weapons.',
        rules:
          'Spend ▶ and 1 Investiture to slick a 15 ft. zone or an enemy’s weapon. Targets test Agility vs your Abrasion DC or fall Prone (or drop a slick weapon).',
      },
      {
        id: 'surge_abrasion_momentum_strike',
        name: 'Skating Momentum',
        actionCost: 'passive',
        rankReq: 3,
        prev: 'surge_abrasion_slick_ground',
        summary: 'Gain Advantage and +1d6 damage when striking after gliding 15+ ft.',
        rules:
          'Whenever you move at least 15 ft. while Slick before making a melee Strike, gain Advantage on the Strike and add +1d6 bonus damage.',
      },
      {
        id: 'surge_abrasion_untouchable',
        name: 'Untouchable Grace',
        actionCost: 'reaction',
        rankReq: 4,
        prev: 'surge_abrasion_momentum_strike',
        summary: 'Redirect a melee hit cleanly off your frictionless armor or skin.',
        rules:
          'As a Reaction (⚡), spend 1 Investiture when hit by a physical attack to deflect the momentum — halve the damage and immediately glide 15 ft. away safely.',
      },
    ]),
  },
  {
    id: 'progression',
    name: 'Progression',
    attribute: 'awareness',
    attributeShort: 'AWA',
    realm: 'spiritual',
    orders: ['Edgedancer', 'Truthwatcher'],
    tagline: 'Channel Regrowth to mend allies’ wounds and injuries, or burst seeds into towering vines.',
    basicAction: 'Regrowth (▶, 1+ Inv): Touch an ally to restore 1d8 + Progression HP, or spend 2 Inv to mend an active Injury.',
    description:
      'Cultivation’s signature Surge governs living growth, cellular regeneration, and thriving botanical flora.',
    talents: makeSurgeTalents('progression', 'Progression', [
      {
        id: 'surge_progression_regrowth',
        name: 'Radiant Regrowth',
        actionCost: '1',
        rankReq: 1,
        summary: 'Heal an ally within reach for 2d6 + Progression Health (or wake an Unconscious comrade).',
        rules:
          'Spend ▶ and 1 Investiture to heal a touched creature for 2d6 + Progression modifier Health and immediately end Bleeding/Afflicted or wake them from 0 Health.',
      },
      {
        id: 'surge_progression_mend_injury',
        name: 'Mend Vicious Wounds',
        actionCost: '2',
        rankReq: 2,
        prev: 'surge_progression_regrowth',
        summary: 'Heal Shallow, Vicious, or even recent Permanent Injuries with Regrowth.',
        rules:
          'Spend ▶▶ and 2 Investiture to test Progression (DC 15 Shallow / DC 20 Vicious) and completely cure an ally’s active Injury and remove 1 level of Exhausted.',
      },
      {
        id: 'surge_progression_verdant_burst',
        name: 'Verdant Surge',
        actionCost: '1',
        rankReq: 3,
        prev: 'surge_progression_mend_injury',
        summary: 'Sprout dense vines & shalebark cover across a 20 ft. zone, restraining enemies.',
        rules:
          'Spend ▶ and 1 Investiture to erupt living vines in a 20 ft. radius: allies gain half cover while enemies must test Agility vs your Progression DC or become Restrained.',
      },
      {
        id: 'surge_progression_beacon_of_life',
        name: 'Aura of Regrowth',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_progression_verdant_burst',
        summary: 'Heal up to 4 allies within 20 ft. simultaneously for 2d8 + Progression HP.',
        rules:
          'Spend ▶▶ and 3 Investiture to wash up to 4 allies within 20 ft. in radiant Regrowth, restoring 2d8 + Progression Health each and clearing Afflicted/Slowed.',
      },
    ]),
  },
  {
    id: 'illumination',
    name: 'Illumination',
    attribute: 'presence',
    attributeShort: 'PRE',
    realm: 'spiritual',
    orders: ['Truthwatcher', 'Lightweaver'],
    tagline: 'Weave photorealistic Lightweavings of sight, sound, disguise, and battlefield misdirection.',
    basicAction: 'Lightweave (▶, 1+ Inv): Create a realistic visual & audible illusion or flawless persona disguise (DC = 10 + Illumination to see through).',
    description:
      'Sculpt light and sound directly from Stormlight — becoming anyone, summoning illusory armies, or blinding foes.',
    talents: makeSurgeTalents('illumination', 'Illumination', [
      {
        id: 'surge_illumination_disguise',
        name: 'Living Persona',
        actionCost: '1',
        rankReq: 1,
        summary: 'Adopt a flawless visual & vocal Lightwoven disguise with Advantage on Deception.',
        rules:
          'Spend ▶ and 1 Investiture to drape yourself in a full sensory Lightweaving disguise for 1 hour (or until Stormlight runs out). Gain Advantage on Deception tests to stay in character.',
      },
      {
        id: 'surge_illumination_dazzling_decoy',
        name: 'Phantom Decoy',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_illumination_disguise',
        summary: 'Create a moving illusory double or battlefield hazard that draws enemy attacks.',
        rules:
          'Spend ▶ and 1 Investiture to project a lifelike illusion up to 15 ft. across within 60 ft. Foes who fail Insight/Perception vs your Illumination DC waste actions targeting it or suffer Disadvantage.',
      },
      {
        id: 'surge_illumination_substantial',
        name: 'Substantial Lightweaving',
        actionCost: '2',
        rankReq: 3,
        prev: 'surge_illumination_dazzling_decoy',
        summary: 'Anchor Lightweavings to spheres so they persist independently and feel solid.',
        rules:
          'Spend ▶▶ and 2 Investiture to sustain up to 3 autonomous Lightweavings anchored to infused spheres; they can distract foes, provide flanking Advantage, and mimic physical weight.',
      },
      {
        id: 'surge_illumination_army_of_light',
        name: 'Mirage of Legends',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_illumination_substantial',
        summary: 'Cloak your entire party in invisibility or conjure an illusory platoon.',
        rules:
          'Spend ▶▶ and 3 Investiture to wrap up to 5 allies in refractive invisibility (Advantage on Stealth, attacks against them suffer Disadvantage) or summon an army of glowing decoys across 60 ft.',
      },
    ]),
  },
  {
    id: 'transformation',
    name: 'Transformation',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    orders: ['Lightweaver', 'Elsecaller'],
    tagline: 'Soulcast objects into any of the Ten Essences — air, smoke, fire, crystal, stone, or oil.',
    basicAction: 'Soulcast (▶▶, 1+ Inv): Persuade a touched object’s Cognitive bead in Shadesmar to transform into another Essence (Transformation vs Object DC).',
    description:
      'Reach into Shadesmar to convince matter to abandon its old identity and become fire, smoke, food, crystal, or stone.',
    talents: makeSurgeTalents('transformation', 'Transformation', [
      {
        id: 'surge_transformation_essence_sculpt',
        name: 'Ten Essences Adept',
        actionCost: '1',
        rankReq: 1,
        summary: 'Soulcast small/medium non-living objects in 1 Action (turn doors to smoke or rocks to food/oil).',
        rules:
          'Reduce Soulcasting simple objects (up to 5 ft. cube) from ▶▶ to ▶. You gain Advantage when Soulcasting into your Order’s favored Essence (e.g., Fire, Smoke, Stone, or Crystal).',
      },
      {
        id: 'surge_transformation_combust',
        name: 'Soulcast Air to Flame',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_transformation_essence_sculpt',
        summary: 'Ignite the air around a distant foe (30 ft.) for 2d8 + Transformation energy damage.',
        rules:
          'Spend ▶ and 1 Investiture to Soulcast air/oil around a target within 30 ft. Test Transformation vs Cognitive or Physical Defense; hits deal 2d8 + Transformation energy damage.',
      },
      {
        id: 'surge_transformation_petrify',
        name: 'Crystallize Weapon or Foe',
        actionCost: '2',
        rankReq: 3,
        prev: 'surge_transformation_combust',
        summary: 'Turn an enemy’s weapon into brittle crystal or partially Soulcast a living target.',
        rules:
          'Spend ▶▶ and 2 Investiture to test Transformation vs a target’s Spiritual Defense within 20 ft. On a hit, deal 3d8 vital damage and inflict Restrained as their limbs begin turning to quartz or smoke.',
      },
      {
        id: 'surge_transformation_grand_soulcaster',
        name: 'Grand Soulcaster',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_transformation_petrify',
        summary: 'Transform massive structures (20 ft. cube) or reshape entire battlefields.',
        rules:
          'Spend ▶▶ and 3 Investiture to Soulcast huge fortifications, chasm bridges, or boulders into smoke, bronze, crystal, or roaring flame instantly.',
      },
    ]),
  },
  {
    id: 'transportation',
    name: 'Transportation',
    attribute: 'intellect',
    attributeShort: 'INT',
    realm: 'cognitive',
    orders: ['Elsecaller', 'Willshaper'],
    tagline: 'Peer into Shadesmar, blink across short gaps, and eventually open Elsegates between Realms.',
    basicAction: 'Peer into Shadesmar (▶, 1 Inv): See Cognitive souls, spren, and hidden creatures within 60 ft., or blink 20 ft. through the Cognitive border.',
    description:
      'Command the space between the Physical and Cognitive Realms — bypassing locked fortresses and stepping across Shadesmar.',
    talents: makeSurgeTalents('transportation', 'Transportation', [
      {
        id: 'surge_transportation_shadesmar_sight',
        name: 'Cognitive Sight',
        actionCost: 'free',
        rankReq: 1,
        summary: 'Sense invisible enemies, spren, and Invested objects by peeking into Shadesmar.',
        rules:
          'Spend ▷ and 1 Investiture to peer into Shadesmar for 1 minute: detect every living soul, spren, fabrial, and invisible threat within 60 ft. (ignores darkness and smoke).',
      },
      {
        id: 'surge_transportation_elseblink',
        name: 'Cognitive Step (Blink)',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_transportation_shadesmar_sight',
        summary: 'Teleport up to 30 ft. to any spot you can see — passing straight through bars or enemies.',
        rules:
          'Spend ▶ and 1 Investiture to slip momentarily into Shadesmar and reappear up to 30 ft. away without provoking Reactive Strikes.',
      },
      {
        id: 'surge_transportation_realm_shift',
        name: 'Elsecall Crossing',
        actionCost: '2',
        rankReq: 3,
        prev: 'surge_transportation_elseblink',
        summary: 'Transition yourself and adjacent allies cleanly into or out of Shadesmar.',
        rules:
          'Spend ▶▶ and 2 Investiture to test Transportation (DC 15) and open a brief Realmatic threshold, crossing between Roshar and Shadesmar with up to 4 willing companions.',
      },
      {
        id: 'surge_transportation_elsegate',
        name: 'Master Elsegate',
        actionCost: '3',
        rankReq: 4,
        prev: 'surge_transportation_realm_shift',
        summary: 'Open a rapid portal across vast battlefield distances or unlock Oathgates.',
        rules:
          'Spend ▶▶▶ and 3 Investiture to tear open a glowing portal connecting two locations within 150 ft. (or traverse vast distances via Shadesmar) for 1 minute.',
      },
    ]),
  },
  {
    id: 'cohesion',
    name: 'Cohesion',
    attribute: 'willpower',
    attributeShort: 'WIL',
    realm: 'cognitive',
    orders: ['Willshaper', 'Stoneward'],
    tagline: 'Mold solid stone like soft clay — sculpt instant fortifications, sink foes, or pass through walls.',
    basicAction: 'Stoneshape (▶, 1+ Inv): Soften and reshape up to a 10 ft. cube of stone, raise cover, or trap enemies in rock (Cohesion vs Physical Defense).',
    description:
      'Command the axial bonds of solid stone — parting fortress walls and sculpting earthen shields at will.',
    talents: makeSurgeTalents('cohesion', 'Cohesion', [
      {
        id: 'surge_cohesion_stone_cover',
        name: 'Raise Stoneworks',
        actionCost: '1',
        rankReq: 1,
        summary: 'Sculpt a 10 ft. stone rampart, staircase, or shelter in a single Action.',
        rules:
          'Spend ▶ and 1 Investiture while touching stone to sculpt instant full cover, bridge a 10 ft. gap, or open a doorway straight through a non-invested stone wall.',
      },
      {
        id: 'surge_cohesion_earth_snare',
        name: 'Sinking Stone',
        actionCost: '1',
        rankReq: 2,
        prev: 'surge_cohesion_stone_cover',
        summary: 'Liquefy stone beneath an enemy’s boots and harden it instantly to Restrain them.',
        rules:
          'Spend ▶ and 1 Investiture within 20 ft. of stone; test Cohesion vs target’s Physical Defense. On a hit, the target is Restrained in solid rock and takes 1d8 impact damage.',
      },
      {
        id: 'surge_cohesion_stone_stride',
        name: 'Swim Through Stone',
        actionCost: '1',
        rankReq: 3,
        prev: 'surge_cohesion_earth_snare',
        summary: 'Glide cleanly through solid rock walls or floors up to half your Movement Rate.',
        rules:
          'Spend ▶ and 2 Investiture to part solid stone around your body like water, moving through walls/ceilings without leaving a tunnel behind you.',
      },
      {
        id: 'surge_cohesion_shatter_earth',
        name: 'Tectonic Upheaval',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_cohesion_stone_stride',
        summary: 'Ripple a 25 ft. stone shockwave tossing enemies Prone and dealing 3d8 impact.',
        rules:
          'Spend ▶▶ and 3 Investiture to send a crashing wave of stone through a 25 ft. area; foes test Agility vs Cohesion DC or suffer 3d8 + Cohesion impact damage and are knocked Prone.',
      },
    ]),
  },
  {
    id: 'tension',
    name: 'Tension',
    attribute: 'strength',
    attributeShort: 'STR',
    realm: 'physical',
    orders: ['Stoneward', 'Bondsmith'],
    tagline: 'Harden flexible cloth into steel shields or turn rigid enemy armor soft as silk.',
    basicAction: 'Stiffen / Soften (▶, 1+ Inv): Harden cloth/rope into Deflect +2 cover or weapons, or soften an enemy’s blade/armor.',
    description:
      'Command the tensile strength of every object you touch — making your cloak deflect arrows like plate armor.',
    talents: makeSurgeTalents('tension', 'Tension', [
      {
        id: 'surge_tension_iron_cloak',
        name: 'Steel-Stiffened Garb',
        actionCost: '1',
        rankReq: 1,
        summary: 'Harden your cloak, uniform, or sash into rigid armor (+2 Deflect until scene ends).',
        rules:
          'Spend ▶ and 1 Investiture to infuse your clothing with Tension: gain +2 Deflect (stacks up to max 4 with light armor) and turn any cloth or rope you hold into a 1d8 impact weapon.',
      },
      {
        id: 'surge_tension_soften_steel',
        name: 'Soften Blade & Shield',
        actionCost: 'reaction',
        rankReq: 2,
        prev: 'surge_tension_iron_cloak',
        summary: 'Turn an enemy’s incoming weapon soft as wet leather to halve its damage.',
        rules:
          'As a Reaction (⚡), spend 1 Investiture when struck by a non-Shard weapon to momentarily soften it — halve the damage and impose Disadvantage on that foe’s next Strike.',
      },
      {
        id: 'surge_tension_unbreakable_line',
        name: 'Unbreakable Bastion',
        actionCost: '1',
        rankReq: 3,
        prev: 'surge_tension_soften_steel',
        summary: 'Harden nearby banners, tents, or allies’ cloaks to grant +2 Deflect to your whole squad.',
        rules:
          'Spend ▶ and 2 Investiture to stiffen gear for up to 3 allies within 15 ft., granting each +2 Deflect and immunity to forced movement for 1 minute.',
      },
      {
        id: 'surge_tension_paragon_rigidity',
        name: 'Immovable Bulwark',
        actionCost: '2',
        rankReq: 4,
        prev: 'surge_tension_unbreakable_line',
        summary: 'Become an unstoppable frontline wall — ignore non-Shard knockback and crush soft armor.',
        rules:
          'Spend ▶▶ and 2 Investiture: for 1 minute your melee Strikes ignore enemy non-Shard armor Deflect and deal +1d8 impact damage as you soften armor at the point of impact.',
      },
    ]),
  },
];

export const SURGES_MAP: Record<SurgeId, SurgeDefinition> = Object.fromEntries(
  STORMLIGHT_SURGES.map((s) => [s.id, s])
) as Record<SurgeId, SurgeDefinition>;

export const ALL_SURGE_TALENTS: TalentDefinition[] = STORMLIGHT_SURGES.flatMap(
  (s) => s.talents
);
