import { ActionCost } from './types';

export interface ConditionDefinition {
  id: string;
  name: string;
  summary: string;
  rules: string;
  hasValue?: boolean;
  isPositive?: boolean;
}

export const COSMERE_CONDITIONS: ConditionDefinition[] = [
  {
    id: 'afflicted',
    name: 'Afflicted',
    summary: 'Taking ongoing damage (poison, fire, bleeding).',
    rules: 'At the start of each turn, suffer the specified ongoing damage until the affliction ends or is treated.',
  },
  {
    id: 'determined',
    name: 'Determined',
    summary: 'Can add an Opportunity to a failed test once.',
    rules: 'When you fail a test, you may remove Determined to add an Opportunity (O) to that test.',
    isPositive: true,
  },
  {
    id: 'disoriented',
    name: 'Disoriented',
    summary: 'Senses rattled — disadvantage on Perception & cannot take reactions.',
    rules: 'Your senses are scrambled (e.g., Tin flare overload). You have disadvantage on Perception tests and cannot use reactions.',
  },
  {
    id: 'empowered',
    name: 'Empowered',
    summary: 'Advantage on all tests and maximum Investiture surge.',
    rules: 'You gain an advantage on all tests and refill Investiture at the start of each turn until the scene ends.',
    isPositive: true,
  },
  {
    id: 'enhanced',
    name: 'Enhanced [+N]',
    summary: 'Temporary attribute boost (e.g., Pewter/Tin burn or Feruchemy tap).',
    rules: 'The listed attribute temporarily increases by +N for skills, movement, lifting, or senses (does not alter Defenses or max Health/Focus/Investiture).',
    hasValue: true,
    isPositive: true,
  },
  {
    id: 'diminished',
    name: 'Diminished [-N]',
    summary: 'Temporary attribute reduction (e.g., while Storing in a metalmind).',
    rules: 'The listed attribute temporarily decreases by N for related skills and derived rates (does not alter Defenses or max pools).',
    hasValue: true,
  },
  {
    id: 'exhausted',
    name: 'Exhausted [-N]',
    summary: 'Cumulative penalty to all tests from fatigue or injuries.',
    rules: 'Subtract N from all your tests. Reduces by 1 after a full Long Rest (unless tied to an unhealed injury).',
    hasValue: true,
  },
  {
    id: 'focused',
    name: 'Focused',
    summary: 'Costs 1 less Focus for abilities and maneuvers.',
    rules: 'Reduce the Focus cost of your abilities and reactions by 1 (minimum 0) until Focused ends.',
    isPositive: true,
  },
  {
    id: 'immobilized',
    name: 'Immobilized',
    summary: 'Movement rate drops to 0.',
    rules: 'You cannot move from your current space, though you can still take other actions and attack normally.',
  },
  {
    id: 'prone',
    name: 'Prone',
    summary: 'On the ground; melee attackers gain advantage, ranged suffer disadvantage.',
    rules: 'Movement is halved (crawling) until you spend an action or half movement to stand. Melee attacks against you gain advantage; ranged attacks suffer disadvantage.',
  },
  {
    id: 'restrained',
    name: 'Restrained',
    summary: 'Grappled or bound; movement 0 and disadvantage on most tests.',
    rules: 'Your movement rate is 0, you gain disadvantage on tests other than escaping, and attacks against you gain advantage.',
  },
  {
    id: 'slowed',
    name: 'Slowed',
    summary: 'Movement rate is halved.',
    rules: 'Your movement rate is halved (round down). Common when carrying too much weight or inside a Cadmium speed bubble.',
  },
  {
    id: 'stunned',
    name: 'Stunned',
    summary: 'Lose 2 actions on your next turn and cannot use reactions.',
    rules: 'You take 2 fewer actions on your next turn (so a Fast turn loses both actions; a Slow turn leaves only 1) and cannot take reactions.',
  },
  {
    id: 'surprised',
    name: 'Surprised',
    summary: 'Caught off guard at combat start.',
    rules: 'On round 1, you must take a Slow turn, lose 1 action, and cannot take reactions until your turn starts.',
  },
  {
    id: 'unconscious',
    name: 'Unconscious',
    summary: 'Dropped to 0 Health — roll an Injury and cannot act.',
    rules: 'You fall Prone, cannot act or react, and suffer an Injury when reduced to 0 Health. Healing restores consciousness.',
  },
];

export interface CombatActionDef {
  id: string;
  name: string;
  cost: ActionCost;
  focusCost?: number;
  category: 'core' | 'reaction' | 'mistborn';
  summary: string;
  detail: string;
}

export const CORE_COMBAT_ACTIONS: CombatActionDef[] = [
  {
    id: 'strike',
    name: 'Strike',
    cost: '1',
    category: 'core',
    summary: 'Attack a target with a weapon or unarmed strike.',
    detail: 'Roll d20 + Weapon Skill vs target’s Physical Defense. Roll Damage Die at the same time! On a hit, deal Damage Die + Skill Modifier. On a miss, you may spend 1 Focus to Graze (deal just the Damage Die roll). Normally 1 Strike per hand per turn.',
  },
  {
    id: 'move',
    name: 'Move',
    cost: '1',
    category: 'core',
    summary: 'Move up to your Movement Rate in feet.',
    detail: 'Walk, climb (half speed), swim (half speed), or stand up from Prone. Leaving an enemy’s melee reach without Disengaging provokes a Reactive Strike.',
  },
  {
    id: 'gain_advantage',
    name: 'Gain Advantage',
    cost: '1',
    category: 'core',
    summary: 'Use a clever skill test to grant Advantage on your next roll.',
    detail: 'Describe a creative setup (feinting with Agility, kicking ash in their eyes, reading their stance with Insight). Succeed on a test vs DC or target Defense to gain an Advantage die on your next test!',
  },
  {
    id: 'brace',
    name: 'Brace',
    cost: '1',
    category: 'core',
    summary: 'Take cover or tighten guard to impose Disadvantage on attackers.',
    detail: 'While near cover (or with a Defensive weapon/shield), incoming attacks against you gain Disadvantage until the start of your next turn.',
  },
  {
    id: 'disengage',
    name: 'Disengage',
    cost: '1',
    category: 'core',
    summary: 'Move 5 feet safely without provoking Reactive Strikes.',
    detail: 'Carefully step back from melee reach so foes cannot use their Reactive Strike reaction against you.',
  },
  {
    id: 'interact',
    name: 'Use a Skill / Interact',
    cost: '1',
    category: 'core',
    summary: 'Reload, pick a lock, open a door, or make a skill test.',
    detail: 'Draw/swap gear, reload a firearm (1▶ unless Quickdraw/Reload trait), administer medicine, or interact with the environment.',
  },
  {
    id: 'recover',
    name: 'Recover',
    cost: '2',
    category: 'core',
    summary: 'Catch your breath — roll your Recovery Die to heal Health or Focus.',
    detail: 'Once per scene (or during a Short Rest), roll your Recovery Die + Willpower and split the total between recovering Health and Focus.',
  },
  {
    id: 'drink_vial',
    name: 'Drink Metal Vial',
    cost: '1',
    category: 'mistborn',
    summary: 'Allomancers only: swallow a metal vial to refill Investiture.',
    detail: 'Restore Investiture up to your Maximum Investiture (commonly up to 5 or full pool per vial) and replenish burned metal reserves.',
  },
  {
    id: 'dodge',
    name: 'Dodge',
    cost: 'reaction',
    focusCost: 1,
    category: 'reaction',
    summary: 'Spend 1 Focus to impose Disadvantage on an incoming attack.',
    detail: 'When targeted by an attack you can sense, spend 1 Focus as your Reaction to give the attacker Disadvantage on their attack roll.',
  },
  {
    id: 'aid',
    name: 'Aid an Ally',
    cost: 'reaction',
    focusCost: 1,
    category: 'reaction',
    summary: 'Spend 1 Focus to give an ally Advantage on their test.',
    detail: 'When an ally within reach or voice range makes a test you can realistically help with, spend 1 Focus to grant them an Advantage die.',
  },
  {
    id: 'avoid_danger',
    name: 'Avoid Danger',
    cost: 'reaction',
    category: 'reaction',
    summary: 'Roll Agility to halve damage or evade a sudden hazard.',
    detail: 'Triggered when caught in a grenade blast, collapsing floor, or area hazard. Succeeding halves damage or avoids a condition.',
  },
  {
    id: 'reactive_strike',
    name: 'Reactive Strike',
    cost: 'reaction',
    focusCost: 1,
    category: 'reaction',
    summary: 'Spend 1 Focus to strike a foe leaving your melee reach.',
    detail: 'When an enemy voluntarily leaves your melee reach without Disengaging, spend 1 Focus to make an immediate melee Strike.',
  },
];

export const PLOT_DIE_GUIDE = {
  intro:
    'The Plot Die is a special 6-sided die rolled alongside your d20 whenever the GM "Raises the Stakes" on dramatic, risky, or story-defining moments.',
  faces: [
    {
      face: '1',
      symbol: 'Complication (+2)',
      type: 'complication' as const,
      bonus: 2,
      effect: 'Add +2 to your d20 roll, BUT the GM introduces a Complication (drawback, lost Focus, or twist).',
    },
    {
      face: '2',
      symbol: 'Complication (+4)',
      type: 'complication' as const,
      bonus: 4,
      effect: 'Add +4 to your d20 roll, BUT the GM introduces a Complication! You often succeed at a dramatic cost.',
    },
    {
      face: '3–4',
      symbol: 'Blank',
      type: 'blank' as const,
      bonus: 0,
      effect: 'No extra side effect — resolve your d20 skill test normally.',
    },
    {
      face: '5–6',
      symbol: 'Opportunity (O)',
      type: 'opportunity' as const,
      bonus: 0,
      effect: 'You gain an Opportunity! Spend it to Aid an Ally, Recover 1 Focus, turn a Hit into a Critical Hit, trigger a weapon/talent trait, or add a cool story perk.',
    },
  ],
  opportunitySpends: [
    { name: 'Aid an Ally', desc: 'Your next ally’s test gains an Advantage die.' },
    { name: 'Collect Yourself', desc: 'Immediately recover 1 Focus.' },
    { name: 'Critical Hit (Attacks)', desc: 'Turn a hit into a Crit — maximize your Damage Die instead of rolling!' },
    { name: 'Trigger Special Trait', desc: 'Activate a Deadly weapon injury or special Path/Metal talent.' },
    { name: 'Influence the Narrative', desc: 'Propose a clever story perk (spot an exit, pickpocket a key, impress a patron).' },
  ],
  complicationSpends: [
    { name: 'Hinder an Ally', desc: 'A PC’s next test gains a Disadvantage die.' },
    { name: 'Become Distracted', desc: 'Lose 1 Focus.' },
    { name: 'Narrative Twist', desc: 'Guards hear your Metal burn, a gun jams, ash blinds you, or a rival notices you.' },
  ],
};
