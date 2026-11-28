import { AttributeKey, RadiantOrderId, SurgeId } from '../../core/types';
import { TalentDefinition } from '../types';

export interface RadiantOrderDefinition {
  id: RadiantOrderId;
  name: string;
  sprenType: string;
  surges: [SurgeId, SurgeId];
  recommendedAttributes: AttributeKey[];
  tagline: string;
  philosophy: string;
  secondIdealPrompt: string;
  thirdIdealPrompt: string;
  fourthIdealPrompt: string;
  bookInspirations: string;
  isLegendaryGmOption?: boolean;
  supportsEnlightened?: boolean;
  talents: TalentDefinition[];
}

function buildOrderTalents(opts: {
  orderId: RadiantOrderId;
  orderName: string;
  sprenType: string;
  surges: [SurgeId, SurgeId];
  secondIdealName: string;
  secondIdealSummary: string;
  secondIdealRules: string;
  resonanceName: string;
  resonanceSummary: string;
  resonanceRules: string;
  extraEnlightened?: TalentDefinition;
}): TalentDefinition[] {
  const firstId = `${opts.orderId}_first_ideal`;
  const secondId = `${opts.orderId}_second_ideal`;
  const thirdId = `${opts.orderId}_third_ideal`;
  const fourthId = `${opts.orderId}_fourth_ideal`;
  const resId = `${opts.orderId}_resonance`;

  const list: TalentDefinition[] = [
    {
      id: firstId,
      name: `${opts.orderName} — First Ideal`,
      treeId: `radiant_${opts.orderId}`,
      treeName: `Radiant: ${opts.orderName}`,
      category: 'radiant',
      isKeyTalent: true,
      actionCost: 'passive',
      prerequisites: { level: 2 },
      summary: `Bond a ${opts.sprenType}, gain Investiture (Stormlight), Breathe Stormlight, Enhance, Regenerate, & unlock ${opts.surges[0]}/${opts.surges[1]}.`,
      rules: `You swear the First Ideal ("Life before Death, Strength before Weakness, Journey before Destination") and form a Nahel bond with a ${opts.sprenType}. You unlock your Investiture pool (2 + max(AWA, PRE)), Breathe Stormlight (▶ inhale from infused spheres to refill Investiture), Enhance (1 Inv → +1 STR/SPD until scene ends), Regenerate (▶ + 1 Inv → recover 1d6 + WIL HP), and gain access to the ${opts.surges[0]} and ${opts.surges[1]} Surge skills!`,
      beginnerTip: 'In the Stormlight Handbook, Radiant Paths officially unlock at Level 2+ (or earlier with the Prisoner Kit’s spren connection!).',
    },
    {
      id: secondId,
      name: `${opts.secondIdealName} (2nd Ideal)`,
      treeId: `radiant_${opts.orderId}`,
      treeName: `Radiant: ${opts.orderName}`,
      category: 'radiant',
      actionCost: '1',
      prerequisites: { level: 3, radiantOrder: [opts.orderId], talents: [firstId] },
      summary: opts.secondIdealSummary,
      rules: opts.secondIdealRules,
    },
    {
      id: resId,
      name: opts.resonanceName,
      treeId: `radiant_${opts.orderId}`,
      treeName: `Radiant: ${opts.orderName}`,
      category: 'radiant',
      actionCost: 'passive',
      prerequisites: { level: 5, radiantOrder: [opts.orderId], talents: [secondId] },
      summary: opts.resonanceSummary,
      rules: opts.resonanceRules,
    },
    {
      id: thirdId,
      name: `${opts.orderName} Shardblade (3rd Ideal)`,
      treeId: `radiant_${opts.orderId}`,
      treeName: `Radiant: ${opts.orderName}`,
      category: 'radiant',
      actionCost: 'free',
      prerequisites: { level: 7, radiantOrder: [opts.orderId], talents: [secondId] },
      summary: 'Summon your spren instantly as a living morphable Radiant Shardblade (2d8 spirit)!',
      rules:
        'Swear the Third Ideal! Summon or dismiss your living Radiant Shardblade as a Free Action (▷) — no 10 heartbeats required. Reshape it into any melee weapon form (spear, greatsword, shield, fork). Deals 2d8 spirit damage and ignores non-invested armor Deflect.',
    },
    {
      id: fourthId,
      name: `${opts.orderName} Shardplate (4th Ideal)`,
      treeId: `radiant_${opts.orderId}`,
      treeName: `Radiant: ${opts.orderName}`,
      category: 'radiant',
      actionCost: 'free',
      prerequisites: { level: 11, radiantOrder: [opts.orderId], talents: [thirdId] },
      summary: 'Summon living lesser-spren Shardplate (Deflect 5, +2 STR, +2 SPD, 4 Charges)!',
      rules:
        'Swear the Fourth Ideal! Summon living Radiant Shardplate as a Free Action (▷): Deflect 5, +2 Strength, +2 Speed, 4 Plate Charges, and you can send pieces of your Plate up to 30 ft. to shield an endangered ally as a Reaction!',
    },
  ];

  if (opts.extraEnlightened) {
    list.push(opts.extraEnlightened);
  }
  return list;
}

export const STORMLIGHT_RADIANT_ORDERS: RadiantOrderDefinition[] = [
  {
    id: 'windrunner',
    name: 'Windrunner',
    sprenType: 'Honorspren',
    surges: ['adhesion', 'gravitation'],
    recommendedAttributes: ['awareness', 'presence', 'strength'],
    tagline: 'Sky-soaring protectors who bind, fly, and shield the helpless.',
    philosophy: 'I will protect those who cannot protect themselves.',
    secondIdealPrompt: 'I will protect those who cannot protect themselves.',
    thirdIdealPrompt: 'I will protect even those I hate, so long as it is right.',
    fourthIdealPrompt: 'I accept that there will be those I cannot protect.',
    bookInspirations: 'Kaladin Stormblessed, Teft, Lopen, Bridge Four',
    talents: buildOrderTalents({
      orderId: 'windrunner',
      orderName: 'Windrunner',
      sprenType: 'Honorspren',
      surges: ['adhesion', 'gravitation'],
      secondIdealName: 'Vow of Protection',
      secondIdealSummary: 'Interpose to guard allies and share Windrunner Squireship bonuses.',
      secondIdealRules:
        'When an ally within 15 ft. is targeted by an attack, spend 1 Investiture as a Reaction (⚡) to Lash yourself into the blow’s path, impose Disadvantage, and grant your ally Determined.',
      resonanceName: 'Strength of Squires',
      resonanceSummary: 'Share Stormlight and Surges with loyal companions fighting beside you.',
      resonanceRules:
        'Up to 3 bonded allies within 50 ft. gain +1 to Physical Defense and can spend 1 Focus to emulate a Basic Lashing or Reverse Lashing while within your aura.',
    }),
  },
  {
    id: 'skybreaker',
    name: 'Skybreaker',
    sprenType: 'Highspren',
    surges: ['division', 'gravitation'],
    recommendedAttributes: ['intellect', 'awareness', 'willpower'],
    tagline: 'Airborne arbiters of law who wield flight and devastating Division.',
    philosophy: 'I will seek justice and uphold a higher code.',
    secondIdealPrompt: 'I will put the law before all else.',
    thirdIdealPrompt: 'I swear to follow the will of a chosen crusade or person of justice.',
    fourthIdealPrompt: 'Complete a Crusade to cleanse injustice from a chosen land.',
    bookInspirations: 'Szeth-son-son-Vallano, Nale, Ki',
    talents: buildOrderTalents({
      orderId: 'skybreaker',
      orderName: 'Skybreaker',
      sprenType: 'Highspren',
      surges: ['division', 'gravitation'],
      secondIdealName: 'Sentence of Law',
      secondIdealSummary: 'Mark a lawbreaker to gain Advantage on Division and Gravitation tests against them.',
      secondIdealRules:
        'Spend ▶ and 1 Investiture to pronounce judgment on a foe within 40 ft. Until the scene ends, your Gravitation and Division rolls against them gain Advantage and deal +1d4 energy damage.',
      resonanceName: 'Unerring Verdict',
      resonanceSummary: 'Read guilt, trace trails from the air, and ignore cover when executing Division.',
      resonanceRules:
        'Gain Advantage on Deduction and Perception tests to uncover crimes or track fugitives; your Division attacks ignore non-invested partial cover.',
    }),
  },
  {
    id: 'dustbringer',
    name: 'Dustbringer',
    sprenType: 'Ashspren',
    surges: ['abrasion', 'division'],
    recommendedAttributes: ['intellect', 'speed', 'strength'],
    tagline: 'Blistering skirmishers who skate frictionlessly and unmake armor to ash.',
    philosophy: 'I will seek self-mastery so I can control the fire within.',
    secondIdealPrompt: 'I will master my destructive impulses to serve a greater discipline.',
    thirdIdealPrompt: 'I will understand what I break before I unmake it.',
    fourthIdealPrompt: 'I accept total responsibility for the ashes I leave behind.',
    bookInspirations: 'Malata, Releasers of old',
    talents: buildOrderTalents({
      orderId: 'dustbringer',
      orderName: 'Dustbringer',
      sprenType: 'Ashspren',
      surges: ['abrasion', 'division'],
      secondIdealName: 'Disciplined Ignition',
      secondIdealSummary: 'Combine Abrasion skate and Division strike into one blinding rush.',
      secondIdealRules:
        'Spend 1 Investiture when you use Abrasion to move 15+ ft.: your next melee Strike or Division attack this turn adds +1d6 burning energy damage and leaves scorching ash footprints.',
      resonanceName: 'Releaser’s Precision',
      resonanceSummary: 'Disassemble traps, locks, and armor cleanly without collateral damage.',
      resonanceRules:
        'Use Division in place of Thievery to disable mechanisms cleanly, and once per turn reroll any 1 on Division damage dice.',
    }),
  },
  {
    id: 'edgedancer',
    name: 'Edgedancer',
    sprenType: 'Cultivationspren',
    surges: ['abrasion', 'progression'],
    recommendedAttributes: ['speed', 'awareness', 'presence'],
    tagline: 'Graceful healers and battlefield skaters who remember the forgotten.',
    philosophy: 'I will remember those who have been forgotten.',
    secondIdealPrompt: 'I will remember those who have been forgotten.',
    thirdIdealPrompt: 'I will listen to those who have been ignored.',
    fourthIdealPrompt: 'I will heal the wounds no one else dares face.',
    bookInspirations: 'Lift, Wyndle, Godeke',
    talents: buildOrderTalents({
      orderId: 'edgedancer',
      orderName: 'Edgedancer',
      sprenType: 'Cultivationspren',
      surges: ['abrasion', 'progression'],
      secondIdealName: 'Graceful Mercy',
      secondIdealSummary: 'Glide past enemies without provoking strikes to deliver instant Regrowth.',
      secondIdealRules:
        'When you move via Abrasion, you may touch an ally along your path and trigger Regrowth (1 Inv) as part of the same Action, restoring 1d8 + Progression Health.',
      resonanceName: 'Unforgotten Steps',
      resonanceSummary: 'Slip past ambushes and bolster healed allies with renewed Focus.',
      resonanceRules:
        'Whenever you heal an ally with Progression, they also recover 1 Focus and can stand from Prone as a Free Action.',
    }),
  },
  {
    id: 'truthwatcher',
    name: 'Truthwatcher',
    sprenType: 'Mistspren',
    surges: ['illumination', 'progression'],
    recommendedAttributes: ['awareness', 'presence', 'intellect'],
    tagline: 'Seers, healers, and scholars who illuminate hidden truths (standard or Enlightened!).',
    philosophy: 'I will seek truth and share it where it is needed.',
    secondIdealPrompt: 'I will seek truth, even when it is painful.',
    thirdIdealPrompt: 'I will speak truth to power without fear.',
    fourthIdealPrompt: 'I will illuminate the path for others to see clearly.',
    bookInspirations: 'Renarin Kholin, Rlain, Stump',
    supportsEnlightened: true,
    talents: buildOrderTalents({
      orderId: 'truthwatcher',
      orderName: 'Truthwatcher',
      sprenType: 'Mistspren',
      surges: ['illumination', 'progression'],
      secondIdealName: 'Revealing Radiance',
      secondIdealSummary: 'Dispel illusions and project clarifying light that grants allies Advantage.',
      secondIdealRules:
        'Spend ▶ and 1 Investiture to radiate pure truth in a 20 ft. radius: hidden enemies and illusions must test vs your Illumination DC or be revealed, and allies gain Advantage on their next Deduction or Insight test.',
      resonanceName: 'Clarity of Sight',
      resonanceSummary: 'Combine Progression healing with glowing visions of weak points.',
      resonanceRules:
        'Allies you heal with Progression gain +1 to their next attack or skill test; you automatically notice lies backed by mundane disguises.',
      extraEnlightened: {
        id: 'truthwatcher_enlightened_vision',
        name: 'Enlightened Future Sight (Sja-anat)',
        treeId: 'radiant_truthwatcher',
        treeName: 'Radiant: Truthwatcher',
        category: 'radiant',
        actionCost: 'reaction',
        prerequisites: { level: 3, radiantOrder: ['truthwatcher'], talents: ['truthwatcher_first_ideal'] },
        summary: 'Enlightened Mistspren gift: glimpse stained-glass futures to alter a Plot Die or reroll a test!',
        rules:
          'If bonded to an Enlightened Mistspren, once per scene as a Reaction (⚡) spend 1 Investiture to force any visible creature (ally or foe) to reroll a d20 or Plot Die as flashes of possible futures shimmer around you.',
        beginnerTip: 'Inspired by Renarin & Rlain! Toggle "Enlightened Spren" in Step 3 to play an Enlightened Truthwatcher.',
      },
    }),
  },
  {
    id: 'lightweaver',
    name: 'Lightweaver',
    sprenType: 'Cryptic (Liespren)',
    surges: ['illumination', 'transformation'],
    recommendedAttributes: ['presence', 'willpower', 'intellect'],
    tagline: 'Artists, spies, and illusionists who grow by speaking personal Truths.',
    philosophy: 'Speak personal Truths rather than rigid oaths.',
    secondIdealPrompt: 'Speak your first deep personal Truth.',
    thirdIdealPrompt: 'Speak a hidden Truth you have long refused to admit.',
    fourthIdealPrompt: 'Confront the core Truth that defines who you truly are.',
    bookInspirations: 'Shallan Davar, Pattern, Hoid, Gaz',
    talents: buildOrderTalents({
      orderId: 'lightweaver',
      orderName: 'Lightweaver',
      sprenType: 'Cryptic',
      surges: ['illumination', 'transformation'],
      secondIdealName: 'Mnemonic Sketch',
      secondIdealSummary: 'Capture photographic memories and project instant illusions to confuse enemies.',
      secondIdealRules:
        'Your Resonance grants near-photographic recall of anything you sketch or study. Spend ▶ and 1 Investiture to project a startling illusion right in an enemy’s face, inflicting Disoriented until end of their next turn.',
      resonanceName: 'Art of Truth & Lies',
      resonanceSummary: 'Blend Illumination and Transformation seamlessly.',
      resonanceRules:
        'Maintain one active Lightweaving disguise at zero Investiture upkeep per scene, and gain Advantage on Soulcasting objects you have carefully sketched.',
    }),
  },
  {
    id: 'elsecaller',
    name: 'Elsecaller',
    sprenType: 'Inkspren',
    surges: ['transformation', 'transportation'],
    recommendedAttributes: ['intellect', 'willpower', 'awareness'],
    tagline: 'Scholar-mages who Soulcast battlefields and step directly through Shadesmar.',
    philosophy: 'I will reach my potential.',
    secondIdealPrompt: 'I will reach my potential through logic and resolve.',
    thirdIdealPrompt: 'I will master myself before commanding the Realms.',
    fourthIdealPrompt: 'I will guide others toward their highest potential.',
    bookInspirations: 'Jasnah Kholin, Ivory',
    talents: buildOrderTalents({
      orderId: 'elsecaller',
      orderName: 'Elsecaller',
      sprenType: 'Inkspren',
      surges: ['transformation', 'transportation'],
      secondIdealName: 'Command the Cognitive',
      secondIdealSummary: 'Soulcast from 20 ft. away without touching the object directly.',
      secondIdealRules:
        'Your Inkspren bond deepens your link to Shadesmar: you can use Transformation (Soulcasting) at up to 20 ft. range by seeing objects’ beads in the Cognitive Realm, and gain +2 to Lore & Deduction tests about Realmatic theory.',
      resonanceName: 'Realmatic Mastery',
      resonanceSummary: 'Combine blink teleportation with instantaneous Soulcasting.',
      resonanceRules:
        'Once per turn after using Transportation to blink, you may spend 1 Investiture to trigger a 1-Action Soulcast immediately with Advantage.',
    }),
  },
  {
    id: 'willshaper',
    name: 'Willshaper',
    sprenType: 'Reacher (Lightspren)',
    surges: ['cohesion', 'transportation'],
    recommendedAttributes: ['willpower', 'intellect', 'awareness'],
    tagline: 'Adventurous liberators who mold stone like clay and break every chain.',
    philosophy: 'I will seek freedom for those in bondage.',
    secondIdealPrompt: 'I will seek freedom for those in bondage.',
    thirdIdealPrompt: 'I will defend the right of every soul to choose its own path.',
    fourthIdealPrompt: 'I will tear down the walls that keep people apart.',
    bookInspirations: 'Venli, Timbre',
    talents: buildOrderTalents({
      orderId: 'willshaper',
      orderName: 'Willshaper',
      sprenType: 'Reacher',
      surges: ['cohesion', 'transportation'],
      secondIdealName: 'Shatter Chains',
      secondIdealSummary: 'Part stone locks and free Restrained or imprisoned allies instantly.',
      secondIdealRules:
        'Spend ▶ and 1 Investiture to dissolve non-invested manacles, locks, or stone restraints within 15 ft., freeing any Restrained/Immobilized allies and granting them +10 ft. movement this round.',
      resonanceName: 'Stone’s Voice',
      resonanceSummary: 'Listen to the memories of stone and sense hidden chambers or ambushes.',
      resonanceRules:
        'Touch stone to learn who passed over it within the last day and detect secret tunnels or creatures standing on stone within 40 ft.',
    }),
  },
  {
    id: 'stoneward',
    name: 'Stoneward',
    sprenType: 'Peakspren',
    surges: ['cohesion', 'tension'],
    recommendedAttributes: ['strength', 'willpower', 'speed'],
    tagline: 'Unbreakable frontline stalwarts who stand firm when all others fall.',
    philosophy: 'I will be there when I am needed.',
    secondIdealPrompt: 'I will be there when I am needed.',
    thirdIdealPrompt: 'I will stand where others fall, even if I stand alone.',
    fourthIdealPrompt: 'I will carry the weight so my allies can endure.',
    bookInspirations: 'Taln, Zu, Dami',
    talents: buildOrderTalents({
      orderId: 'stoneward',
      orderName: 'Stoneward',
      sprenType: 'Peakspren',
      surges: ['cohesion', 'tension'],
      secondIdealName: 'Hold the Line',
      secondIdealSummary: 'Anchor yourself in stone to shrug off damage and intercept enemy charges.',
      secondIdealRules:
        'Spend ▶ and 1 Investiture to root your stance: gain +2 Deflect, immunity to Prone and knockback, and enemies leaving your 10 ft. reach provoke a Reactive Strike without costing Focus.',
      resonanceName: 'Resolute Vanguard',
      resonanceSummary: 'Grant steadfast resilience to nearby allies and master every weapon.',
      resonanceRules:
        'Gain Advantage on Athletics and Discipline tests; allies within 10 ft. of you gain +1 Physical Defense while you stand upright.',
    }),
  },
  {
    id: 'bondsmith',
    name: 'Bondsmith (GM-Approved)',
    sprenType: 'Stormfather / Nightwatcher / Sibling',
    surges: ['adhesion', 'tension'],
    recommendedAttributes: ['presence', 'willpower', 'strength'],
    tagline: 'Legendary unifiers (only three exist on Roshar!) who open Perpendicularities and bind realms.',
    philosophy: 'I will unite instead of divide.',
    secondIdealPrompt: 'I will unite instead of divide. I will bring men together.',
    thirdIdealPrompt: 'I will take responsibility for what I have done. If I must fall, I will rise each time a better man.',
    fourthIdealPrompt: 'Forge a lasting Spiritual bond across nations and realms.',
    bookInspirations: 'Dalinar Kholin, Navani Kholin',
    isLegendaryGmOption: true,
    talents: buildOrderTalents({
      orderId: 'bondsmith',
      orderName: 'Bondsmith',
      sprenType: 'Godspren',
      surges: ['adhesion', 'tension'],
      secondIdealName: 'Forge Connection',
      secondIdealSummary: 'Unite allies’ spirits to share Focus and instantly understand any culture/language.',
      secondIdealRules:
        'Spend ▶ and 1 Investiture to link up to 4 allies within 30 ft.: they share telepathic clarity, understand all local languages, and gain +1 Focus.',
      resonanceName: 'Open Honor’s Perpendicularity',
      resonanceSummary: 'Once per Long Rest, unleash a pillar of golden light refilling every ally’s Investiture!',
      resonanceRules:
        'Spend ▶▶▶ once per Long Rest to clap the three Realms together: every Radiant and fabrial within 60 ft. immediately refills to Maximum Investiture and sheds radiant golden light.',
    }),
  },
];

export const RADIANT_ORDERS_MAP: Record<RadiantOrderId, RadiantOrderDefinition> = Object.fromEntries(
  STORMLIGHT_RADIANT_ORDERS.map((o) => [o.id, o])
) as Record<RadiantOrderId, RadiantOrderDefinition>;

export const ALL_RADIANT_TALENTS: TalentDefinition[] = STORMLIGHT_RADIANT_ORDERS.flatMap(
  (o) => o.talents
);
