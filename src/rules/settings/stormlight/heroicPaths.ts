import { HeroicPathDefinition, TalentDefinition } from '../types';

export const STORMLIGHT_HEROIC_PATHS: HeroicPathDefinition[] = [
  // ==========================================================================
  // 1. AGENT (Investigator, Spy, Thief)
  // ==========================================================================
  {
    id: 'agent',
    name: 'Agent',
    tagline: 'Ghostblood infiltrators, Veden spies, and quick-witted sleuths.',
    description:
      'Agents thrive in the shadows of Highprince camps and Palanaeum corridors — uncovering secrets, dismantling plots, and twisting luck in their favor with the Plot Die.',
    startingSkill: 'insight',
    keyTalentId: 'opportunist',
    recommendedAttributes: ['speed', 'awareness', 'intellect'],
    bookInspirations: 'Shallan (Veil), Mraize, Felt, Yalb',
    keyTalent: {
      id: 'opportunist',
      name: 'Opportunist',
      treeId: 'agent',
      treeName: 'Agent (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: 'free',
      prerequisites: {},
      summary: 'Once per round, reroll the Plot Die on any test you make!',
      rules:
        'Once per round, when you raise the stakes and roll a Plot Die, you may reroll the Plot Die and choose which result to keep — turning Complications into Opportunities.',
      beginnerTip: 'Pairs brilliantly with Lightweavers and Truthwatchers!',
    },
    specialties: [
      {
        id: 'agent_investigator',
        name: 'Investigator',
        tagline: 'Read clues, expose conspiracies, and notice every hidden detail.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Sherlock-sharp detectives tracking assassins across Urithiru and Kharbranth.',
        exampleArchetypes: 'Warcamp Constable, Ghostblood Hunter, Azish Auditor',
        talents: [
          {
            id: 'sl_watchful_eye',
            name: 'Watchful Eye',
            treeId: 'sl_agent_investigator',
            treeName: 'Agent — Investigator',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['opportunist'], skills: [{ skill: 'deduction', rank: 1 }] },
            summary: 'Study a scene or suspect to reveal weak points and gain Advantage.',
            rules:
              'Spend ▶ and test Deduction or Insight vs target’s Cognitive Defense. On success, learn one hidden motive or weakness and gain Advantage on your next two tests against them.',
          },
          {
            id: 'sl_collected_evidence',
            name: 'Unravel the Plot',
            treeId: 'sl_agent_investigator',
            treeName: 'Agent — Investigator',
            category: 'heroic',
            actionCost: 'reaction',
            prerequisites: { talents: ['sl_watchful_eye'], skills: [{ skill: 'insight', rank: 2 }] },
            summary: 'Spend 1 Focus to turn an enemy’s deception or ambush against them.',
            rules:
              'As a Reaction (⚡), spend 1 Focus when a foe attempts Deception or Stealth nearby to immediately test Insight/Perception with Advantage and grant allies Determined.',
          },
        ],
      },
      {
        id: 'agent_spy',
        name: 'Spy',
        tagline: 'Master personas, courtly espionage, and covert social infiltration.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Hidden agents moving seamlessly between Alethi camps, Thaylen ports, and enemy courts.',
        exampleArchetypes: 'Ghostblood Operative, Sons of Honor Mole, Veil Persona',
        talents: [
          {
            id: 'sl_double_life',
            name: 'Cover Identity',
            treeId: 'sl_agent_spy',
            treeName: 'Agent — Spy',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['opportunist'], skills: [{ skill: 'deception', rank: 1 }] },
            summary: 'Maintain forged papers, false personas, and Advantage when bluffing nobles or guards.',
            rules:
              'You maintain a convincing cover identity in any city you visit. Gain Advantage on Deception tests to impersonate another rank or pass checkpoints.',
          },
          {
            id: 'sl_whispered_dagger',
            name: 'Subtle Strike',
            treeId: 'sl_agent_spy',
            treeName: 'Agent — Spy',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_double_life'], skills: [{ skill: 'stealth', rank: 2 }] },
            summary: 'Deal +1d8 precision damage against Surprised or unsuspecting targets.',
            rules:
              'When you Strike a target with Advantage or before they act in combat, add +1d8 damage and optionally spend an Opportunity to conceal the attack’s source.',
          },
        ],
      },
      {
        id: 'agent_thief',
        name: 'Thief',
        tagline: 'Pick locks, lift sphere pouches, and vanish over storm-slick roofs.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Nimble street rogues and nimble vault-breakers from Thaylenah to Azir.',
        exampleArchetypes: 'Sphere Cutpurse, Vault Cracker, Street Acrobat',
        talents: [
          {
            id: 'sl_nimble_fingers',
            name: 'Cheap Trick',
            treeId: 'sl_agent_thief',
            treeName: 'Agent — Thief',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['opportunist'], skills: [{ skill: 'thievery', rank: 1 }] },
            summary: 'Use Thievery to Gain Advantage in combat or snag a foe’s sphere pouch mid-fight.',
            rules:
              'Spend ▶ to test Thievery vs Physical Defense: impose Disoriented or snatch an unheld item (such as a sphere pouch or fabrial) straight off their belt!',
          },
          {
            id: 'sl_shadow_step',
            name: 'Shadow Slip',
            treeId: 'sl_agent_thief',
            treeName: 'Agent — Thief',
            category: 'heroic',
            actionCost: 'free',
            prerequisites: { talents: ['sl_nimble_fingers'], skills: [{ skill: 'stealth', rank: 2 }] },
            summary: 'Disengage and Hide cleanly after striking or interacting.',
            rules:
              'Spend 1 Focus as a Free Action (▷) to Disengage 10 ft. and immediately make a Stealth test if near shadow or cover.',
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 2. ENVOY (Diplomat, Faithful, Mentor)
  // ==========================================================================
  {
    id: 'envoy',
    name: 'Envoy',
    tagline: 'Vorin ardents, Azish diplomats, and inspiring mentors.',
    description:
      'Envoys shape Roshar with conviction, empathy, and persuasion — rallying broken allies, brokering impossible coalitions, and turning conversations into decisive victories.',
    startingSkill: 'discipline',
    keyTalentId: 'rousing_presence',
    recommendedAttributes: ['presence', 'willpower', 'awareness'],
    bookInspirations: 'Navani, Fen, Jasnah (diplomat), Sigzil, Wit',
    keyTalent: {
      id: 'rousing_presence',
      name: 'Rousing Presence',
      treeId: 'envoy',
      treeName: 'Envoy (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: '1',
      prerequisites: {},
      summary: 'Inspire an ally within 30 ft., granting them the Determined condition!',
      rules:
        'Spend ▶ to speak encouraging or grounding words to an ally within 30 ft.: they become Determined until the scene ends (letting them add an Opportunity to any failed test!).',
      beginnerTip: 'Determined is one of the strongest party buffs in the entire Cosmere RPG.',
    },
    specialties: [
      {
        id: 'envoy_diplomat',
        name: 'Diplomat',
        tagline: 'Negotiate treaties, disarm hostility, and sway Highprinces.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Skilled envoys capable of halting a duel or forging a Coalition of Monarchs.',
        exampleArchetypes: 'Coalition Ambassador, Thaylen Trade Negotiator, Azish Vizier',
        talents: [
          {
            id: 'sl_steadfast_parley',
            name: 'Steadfast Parley',
            treeId: 'sl_envoy_diplomat',
            treeName: 'Envoy — Diplomat',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['rousing_presence'], skills: [{ skill: 'persuasion', rank: 1 }] },
            summary: 'De-escalate combat or sway a target’s Cognitive Defense with Persuasion.',
            rules:
              'Spend ▶ and test Persuasion vs a foe’s Cognitive Defense: on success, impose Disadvantage on their next attack against you or your allies, or advance a Conversation goal by 1 step.',
          },
          {
            id: 'sl_coalition_pact',
            name: 'Voice of the Coalition',
            treeId: 'sl_envoy_diplomat',
            treeName: 'Envoy — Diplomat',
            category: 'heroic',
            actionCost: '2',
            prerequisites: { talents: ['sl_steadfast_parley'], skills: [{ skill: 'persuasion', rank: 2 }] },
            summary: 'Grant up to 3 allies Determined and +1 Focus during tense negotiations or battles.',
            rules:
              'Spend ▶▶ and 1 Focus once per scene to rally up to 3 allies within 30 ft., granting each Determined and immediately restoring 1 Focus.',
          },
        ],
      },
      {
        id: 'envoy_faithful',
        name: 'Faithful',
        tagline: 'Devoted ardents, Stone Shamans, and keepers of spiritual resolve.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Spiritual guides channeling Vorin devotion, Passions, or ancient songs.',
        exampleArchetypes: 'Vorin Ardent, Listener Songkeeper, Iriali Seeker',
        talents: [
          {
            id: 'sl_devout_conviction',
            name: 'Unwavering Calling',
            treeId: 'sl_envoy_faithful',
            treeName: 'Envoy — Faithful',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['rousing_presence'], skills: [{ skill: 'discipline', rank: 1 }] },
            summary: 'Resist mental fear & emotional manipulation; +2 Max Focus.',
            rules:
              'Gain Advantage on Discipline tests to resist fear, intimidation, or spiritual influence. Your Focus maximum increases by +1 (stacks cleanly with other talents).',
          },
          {
            id: 'sl_inspiring_sermon',
            name: 'Words of Comfort',
            treeId: 'sl_envoy_faithful',
            treeName: 'Envoy — Faithful',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_devout_conviction'], skills: [{ skill: 'discipline', rank: 2 }] },
            summary: 'Clear Disoriented/Fear from an ally and restore 1d6 + WIL Focus or Health.',
            rules:
              'Spend ▶ and 1 Focus to steady an ally within 20 ft.: clear Disoriented or frightened effects and restore 1d6 + Willpower Health or 2 Focus.',
          },
        ],
      },
      {
        id: 'envoy_mentor',
        name: 'Mentor',
        tagline: 'Seasoned teachers who elevate their companions’ strengths.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Experienced veterans who guide younger heroes toward greatness.',
        exampleArchetypes: 'Ardent Swordmaster, Bridge Sergeant, Wise Storyteller',
        talents: [
          {
            id: 'sl_guiding_advice',
            name: 'Practical Lesson',
            treeId: 'sl_envoy_mentor',
            treeName: 'Envoy — Mentor',
            category: 'heroic',
            actionCost: 'reaction',
            prerequisites: { talents: ['rousing_presence'], skills: [{ skill: 'insight', rank: 1 }] },
            summary: 'Aid an Ally without spending Focus once per round!',
            rules:
              'Once per round, when you use the Aid an Ally Reaction (⚡) for a companion within 20 ft., reduce its Focus cost to 0 and grant them +2 if they fail by 2 or less.',
          },
          {
            id: 'sl_shared_wisdom',
            name: 'Pass the Torch',
            treeId: 'sl_envoy_mentor',
            treeName: 'Envoy — Mentor',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_guiding_advice'], skills: [{ skill: 'leadership', rank: 2 }] },
            summary: 'Lend one of your own Expertises or +1d4 bonus to an ally’s critical test.',
            rules:
              'Spend ▶ to coach an ally within 20 ft.: until the end of their next turn, they count as having one of your Expertises and add +1d4 to their next skill test.',
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 3. HUNTER (Archer, Assassin, Tracker)
  // ==========================================================================
  {
    id: 'hunter',
    name: 'Hunter',
    tagline: 'Chasmfiend trackers, Horneater archers, and deadly assassins.',
    description:
      'Hunters lock onto a single Quarry and never let go — tracking across windswept plateaus, loosing arrows from afar, and eliminating high-value targets.',
    startingSkill: 'perception',
    keyTalentId: 'seek_quarry',
    recommendedAttributes: ['awareness', 'speed', 'strength'],
    bookInspirations: 'Rock (archer), Szeth (assassin), Rlain (scout), Cord',
    keyTalent: {
      id: 'seek_quarry',
      name: 'Seek Quarry',
      treeId: 'hunter',
      treeName: 'Hunter (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: '1',
      prerequisites: {},
      summary: 'Designate a target as your Quarry to gain Advantage on tracking, studying, & attacking them!',
      rules:
        'Spend ▶ to mark one creature you can see or track as your Quarry until defeated or changed. You gain Advantage on Perception, Survival, and your first Strike each round against your Quarry.',
    },
    specialties: [
      {
        id: 'hunter_archer',
        name: 'Archer',
        tagline: 'Pinpoint longbow and grandbow mastery across chasm battlefields.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Master bowmen who dominate range on the Shattered Plains.',
        exampleArchetypes: 'Bridge Four Bowmen, Horneater Marksman, Grandbow Sharpshooter',
        talents: [
          {
            id: 'sl_deadeye_shot',
            name: 'Steady Aim',
            treeId: 'sl_hunter_archer',
            treeName: 'Hunter — Archer',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['seek_quarry'], skills: [{ skill: 'heavy_weaponry', rank: 1 }] },
            summary: 'Aim carefully to ignore partial cover and add +1d6 damage to your next bow Strike.',
            rules:
              'Spend ▶ to steady your breath: your next ranged Strike this turn ignores partial cover, extends long range by 50%, and deals +1d6 keen damage.',
          },
          {
            id: 'sl_chasm_volley',
            name: 'Piercing Volley',
            treeId: 'sl_hunter_archer',
            treeName: 'Hunter — Archer',
            category: 'heroic',
            actionCost: '2',
            prerequisites: { talents: ['sl_deadeye_shot'], skills: [{ skill: 'perception', rank: 2 }] },
            summary: 'Loose two rapid arrows at your Quarry or pin a foe in place.',
            rules:
              'Spend ▶▶ and 1 Focus to make two ranged Strikes with a bow (second target can be the same Quarry!) without the normal once-per-weapon limit.',
          },
        ],
      },
      {
        id: 'hunter_assassin',
        name: 'Assassin',
        tagline: 'Silent, lethal eliminators striking from the mists or shadows.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Cold-blooded killers trained in poisons, ambushes, and fatal precision.',
        exampleArchetypes: 'Ghostblood Blade, White-Clad Assassin, Court Poisoner',
        talents: [
          {
            id: 'sl_fatal_opening',
            name: 'Lethal Opening',
            treeId: 'sl_hunter_assassin',
            treeName: 'Hunter — Assassin',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['seek_quarry'], skills: [{ skill: 'stealth', rank: 1 }] },
            summary: 'Maximize bonus damage dice on your first hit against a Surprised Quarry.',
            rules:
              'When you hit your Quarry while hidden or during Round 1 of combat, deal +1d8 bonus damage and inflict Afflicted (bleeding/poison 1d4).',
          },
          {
            id: 'sl_vanish_in_smoke',
            name: 'Kill & Vanish',
            treeId: 'sl_hunter_assassin',
            treeName: 'Hunter — Assassin',
            category: 'heroic',
            actionCost: 'free',
            prerequisites: { talents: ['sl_fatal_opening'], skills: [{ skill: 'light_weaponry', rank: 2 }] },
            summary: 'When you drop your Quarry or score a Crit, move 15 ft. & Hide as a Free Action.',
            rules:
              'Once per turn, when you score a Critical Hit or reduce your Quarry to 0 Health, immediately Disengage 15 ft. and gain Advantage on Stealth.',
          },
        ],
      },
      {
        id: 'hunter_tracker',
        name: 'Tracker',
        tagline: 'Wilderness guides, chasm scouts, and greatshell hunters.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Hardy survivors who read highstorms, navigate chasms, and tame axehounds.',
        exampleArchetypes: 'Chasmfiend Scout, Frostlands Guide, Axehound Handler',
        talents: [
          {
            id: 'sl_chasm_runner',
            name: 'Surefooted Scout',
            treeId: 'sl_hunter_tracker',
            treeName: 'Hunter — Tracker',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['seek_quarry'], skills: [{ skill: 'survival', rank: 1 }] },
            summary: '+5 ft. Movement Rate, ignore rocky difficult terrain, and never get lost in storms.',
            rules:
              'You ignore difficult rocky/muddy terrain, gain Advantage on Survival checks to predict Highstorms or find shelter, and can always alert allies to prevent Surprise.',
          },
          {
            id: 'sl_hunt_the_beast',
            name: 'Greatshell Slayer',
            treeId: 'sl_hunter_tracker',
            treeName: 'Hunter — Tracker',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_chasm_runner'], skills: [{ skill: 'survival', rank: 2 }] },
            summary: 'Expose weak carapace joints on Large+ foes, bypassing 2 points of Deflect.',
            rules:
              'Spend ▶ to call out a chink in your Quarry’s carapace or armor: until your next turn, all attacks by you and your allies against your Quarry ignore 2 points of Deflect.',
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 4. LEADER (Champion, Officer, Politico)
  // ==========================================================================
  {
    id: 'leader',
    name: 'Leader',
    tagline: 'Highprince commanders, bridge captains, and charismatic champions.',
    description:
      'Leaders turn ordinary soldiers into legends — issuing decisive commands, boosting allies’ rolls with Command Dice, and holding the line against impossible odds.',
    startingSkill: 'leadership',
    keyTalentId: 'decisive_command',
    recommendedAttributes: ['presence', 'strength', 'willpower'],
    bookInspirations: 'Dalinar Kholin, Kaladin (Captain), Sadeas, Jasnah',
    keyTalent: {
      id: 'decisive_command',
      name: 'Decisive Command',
      treeId: 'leader',
      treeName: 'Leader (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: '1',
      prerequisites: {},
      summary: 'Spend 1 Focus to grant an ally within 20 ft. a d4 Command Die to add to their next test!',
      rules:
        'Spend ▶ and 1 Focus to bark a sharp tactical order to an ally within 20 ft.: they gain a 1d4 Command Die they can add to any d20 test before the end of their next turn.',
    },
    specialties: [
      {
        id: 'leader_champion',
        name: 'Champion',
        tagline: 'Lead from the front like the Blackthorn — inspire courage through valor.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Heroic frontline exemplars whose sheer presence makes allies fearless.',
        exampleArchetypes: 'Blackthorn Vanguard, Bridge Leader, Duelist Hero',
        talents: [
          {
            id: 'sl_valiant_charge',
            name: 'Valiant Example',
            treeId: 'sl_leader_champion',
            treeName: 'Leader — Champion',
            category: 'heroic',
            actionCost: 'free',
            prerequisites: { talents: ['decisive_command'], skills: [{ skill: 'athletics', rank: 1 }] },
            summary: 'When you hit a tough foe in melee, grant an ally a free d4 Command Die!',
            rules:
              'Once per round, when you hit an enemy with a melee Strike, grant one ally within 30 ft. a 1d4 Command Die at zero Focus cost.',
          },
          {
            id: 'sl_resolute_stand',
            name: 'Unbreakable Valor',
            treeId: 'sl_leader_champion',
            treeName: 'Leader — Champion',
            category: 'heroic',
            actionCost: 'reaction',
            prerequisites: { talents: ['sl_valiant_charge'], skills: [{ skill: 'leadership', rank: 2 }] },
            summary: 'Stay standing at 1 Health once per scene and rally every ally within 30 ft.',
            rules:
              'Once per Long Rest, when reduced to 0 Health, drop to 1 Health instead and immediately grant up to 3 allies within 30 ft. +5 Temporary Health.',
          },
        ],
      },
      {
        id: 'leader_officer',
        name: 'Officer',
        tagline: 'Coordinate formations, flank maneuvers, and decisive battlefield timing.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Disciplined Alethi, Azish, or Singer captains commanding squads cleanly.',
        exampleArchetypes: 'Cobalt Guard Captain, Windrunner Squad Leader, Warcamp Tactician',
        talents: [
          {
            id: 'sl_tactical_reposition',
            name: 'Move to Flank!',
            treeId: 'sl_leader_officer',
            treeName: 'Leader — Officer',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['decisive_command'], skills: [{ skill: 'leadership', rank: 1 }] },
            summary: 'Command up to 2 allies to immediately Move 15 ft. safely without provoking strikes.',
            rules:
              'Spend ▶ and 1 Focus: up to 2 allies within 30 ft. may immediately use their Reaction to Move up to 15 ft. without provoking Reactive Strikes.',
          },
          {
            id: 'sl_coordinated_strike',
            name: 'Coordinated Assault',
            treeId: 'sl_leader_officer',
            treeName: 'Leader — Officer',
            category: 'heroic',
            actionCost: '2',
            prerequisites: { talents: ['sl_tactical_reposition'], skills: [{ skill: 'leadership', rank: 2 }] },
            summary: 'Upgrade your Command Die to 1d6 and let an ally make an immediate Strike.',
            rules:
              'Your Command Die upgrades from 1d4 to 1d6. Spend ▶▶ and 1 Focus to let one ally within 20 ft. immediately make a free Strike using their Reaction.',
          },
        ],
      },
      {
        id: 'leader_politico',
        name: 'Politico',
        tagline: 'Highlords, court schemers, and masters of favors and leverage.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Commanders of politics, trade guilds, and high-society reputation.',
        exampleArchetypes: 'Alethi Highlady, Thaylen Guildmaster, Veden Schemer',
        talents: [
          {
            id: 'sl_call_in_favor',
            name: 'Cutthroat Leverage',
            treeId: 'sl_leader_politico',
            treeName: 'Leader — Politico',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['decisive_command'], skills: [{ skill: 'deception', rank: 1 }] },
            summary: 'Rattle a rival’s composure with sharp intimidation or social leverage.',
            rules:
              'Spend ▶ to test Persuasion, Deception, or Intimidation vs a target’s Spiritual Defense: on success, they lose 2 Focus and suffer Disadvantage on their next test.',
          },
          {
            id: 'sl_house_patronage',
            name: 'Web of Influence',
            treeId: 'sl_leader_politico',
            treeName: 'Leader — Politico',
            category: 'heroic',
            actionCost: 'special',
            prerequisites: { talents: ['sl_call_in_favor'], skills: [{ skill: 'persuasion', rank: 2 }] },
            summary: 'Leverage contacts to secure audiences, rare gear, or local safe passage.',
            rules:
              'Once per chapter, invoke your political network to obtain an audience with local nobility, borrow rare equipment/fabrials, or arrange safe travel.',
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 5. SCHOLAR (Artifabrian, Strategist, Surgeon)
  // ==========================================================================
  {
    id: 'scholar',
    name: 'Scholar',
    tagline: 'Navani-style Artifabrians, Palanaeum strategists, and battlefield surgeons.',
    description:
      'Scholars master Roshar’s deepest sciences — crafting spren-powered Fabrials, saving lives on blood-soaked plains, and reassigning floating skills with Erudition.',
    startingSkill: 'lore',
    keyTalentId: 'erudition',
    recommendedAttributes: ['intellect', 'awareness', 'willpower'],
    bookInspirations: 'Navani Kholin, Jasnah Kholin, Lirin, Kaladin (Surgeon), Sigzil',
    keyTalent: {
      id: 'erudition',
      name: 'Erudition',
      treeId: 'scholar',
      treeName: 'Scholar (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: 'passive',
      prerequisites: {},
      summary: 'Gain 2 floating temporary +1 ranks in Cognitive skills + 1 flexible Expertise after a Long Rest!',
      rules:
        'After a Long Rest with books or study notes, assign +1 temporary skill rank to two non-Surge Cognitive skills (Crafting, Deduction, Discipline, Intimidation, Lore, Medicine) and gain 1 temporary Cultural or Utility Expertise.',
    },
    specialties: [
      {
        id: 'scholar_artifabrian',
        name: 'Artifabrian',
        tagline: 'Design, build, and overcharge spren-trapping Fabrials & Painrials.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Roshar’s magical engineers crafting spanreeds, augmenters, and flying platforms.',
        exampleArchetypes: 'Urithiru Fabrial Engineer, Gemstone Artificer, Gadgeteer',
        talents: [
          {
            id: 'sl_fabrial_craft',
            name: 'Artifabrian’s Workshop',
            treeId: 'sl_scholar_artifabrian',
            treeName: 'Scholar — Artifabrian',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['erudition'], skills: [{ skill: 'crafting', rank: 1 }] },
            summary: 'Start with a signature Simple Fabrial and craft/modify Fabrials at half sphere cost!',
            rules:
              'You gain Fabrial Crafting expertise, begin with one custom simple Fabrial (such as a Painrial, Heatrial, Warning Fabrial, or Spanreed), and craft or upgrade Fabrials at 50% sphere cost.',
            beginnerTip: 'The best way to start playing with Rosharan magic tech right at Level 1!',
          },
          {
            id: 'sl_overcharge_fabrial',
            name: 'Overcharge Gemstone',
            treeId: 'sl_scholar_artifabrian',
            treeName: 'Scholar — Artifabrian',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_fabrial_craft'], skills: [{ skill: 'crafting', rank: 2 }] },
            summary: 'Overclock a Fabrial or Half-Shard to double its effect or restore 2 Charges.',
            rules:
              'Spend ▶ and 1 Focus (or 1 infused sphere) to recharge a Fabrial by +2 Charges or empower a Painrial/Augmenter strike with +1d8 energy damage.',
          },
        ],
      },
      {
        id: 'scholar_strategist',
        name: 'Strategist',
        tagline: 'Outthink generals three moves ahead and control the pace of battle.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Brilliant tacticians predicting troop movements, duels, and highstorm timings.',
        exampleArchetypes: 'Battlefield Tactician, Military Scholar, Chessmaster',
        talents: [
          {
            id: 'sl_mind_of_war',
            name: 'Predict the Opening',
            treeId: 'sl_scholar_strategist',
            treeName: 'Scholar — Strategist',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['erudition'], skills: [{ skill: 'deduction', rank: 1 }] },
            summary: 'Analyze an enemy’s pattern to grant your whole squad +2 against their next action.',
            rules:
              'Spend ▶ and test Deduction vs a foe’s Cognitive Defense: until your next turn, allies gain Advantage on their next attack against that foe or impose Disadvantage on that foe’s next Strike.',
          },
          {
            id: 'sl_turn_the_tide',
            name: 'Master Plan',
            treeId: 'sl_scholar_strategist',
            treeName: 'Scholar — Strategist',
            category: 'heroic',
            actionCost: 'reaction',
            prerequisites: { talents: ['sl_mind_of_war'], skills: [{ skill: 'lore', rank: 2 }] },
            summary: 'Swap Fast/Slow turn order or negate an enemy Surprise round once per combat.',
            rules:
              'At the start of any round, spend 1 Focus as a Reaction (⚡) to switch one ally from a Slow Turn to a Fast Turn (keeping 3 actions!) or clear Surprised from up to 2 allies.',
          },
        ],
      },
      {
        id: 'scholar_surgeon',
        name: 'Surgeon',
        tagline: 'Patch battlefield wounds, stabilize dying allies, and heal injuries.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Essential field medics keeping bridge crews and warcamp squads alive.',
        exampleArchetypes: 'Hearthstone Surgeon, Kharbranth Physician, Battlefield Medic',
        talents: [
          {
            id: 'sl_field_medicine',
            name: 'Field Medicine',
            treeId: 'sl_scholar_surgeon',
            treeName: 'Scholar — Surgeon',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['erudition'], skills: [{ skill: 'medicine', rank: 1 }] },
            summary: 'Heal an adjacent ally for 1d8 + Medicine HP mid-combat without needing magic!',
            rules:
              'Spend ▶ (once per ally per Short Rest) and test Medicine (DC 10) to bandage wounds: restore 1d8 + Medicine rank Health and immediately stabilize an Unconscious ally.',
          },
          {
            id: 'sl_anatomy_mastery',
            name: 'Anatomical Precision',
            treeId: 'sl_scholar_surgeon',
            treeName: 'Scholar — Surgeon',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['sl_field_medicine'], skills: [{ skill: 'medicine', rank: 2 }] },
            summary: 'Treat Shallow & Vicious Injuries during Short Rests, and add +1d4 to precise strikes.',
            rules:
              'Reduce Medicine DCs to treat Injuries by 5 (and treat them during a Short Rest). When you Strike with a Light Weapon, add +1d4 vital damage on an Opportunity.',
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 6. WARRIOR (Duelist, Shardbearer, Soldier)
  // ==========================================================================
  {
    id: 'warrior',
    name: 'Warrior',
    tagline: 'Alethi duelists, legendary Shardbearers, and unbreakable spear-soldiers.',
    description:
      'Warriors dominate Rosharan combat with disciplined stances, gleaming Shardblades, spear formations, and unyielding grit.',
    startingSkill: 'athletics',
    keyTalentId: 'vigilant_stance',
    recommendedAttributes: ['strength', 'speed', 'willpower'],
    bookInspirations: 'Adolin Kholin, Kaladin (Spearman), Zahel, Dalinar, Eshonai',
    keyTalent: {
      id: 'vigilant_stance',
      name: 'Vigilant Stance',
      treeId: 'warrior',
      treeName: 'Warrior (Key Talent)',
      category: 'heroic',
      isKeyTalent: true,
      actionCost: '1',
      prerequisites: {},
      summary: 'Enter a martial combat stance reducing Dodge/Reactive Strike Focus costs by 1!',
      rules:
        'Spend ▶ to enter Vigilant Stance until the scene ends: reduce the Focus cost of Dodge and Reactive Strike by 1 (to 0!) and unlock advanced Duelist, Shardbearer, and Soldier stances.',
    },
    specialties: [
      {
        id: 'warrior_duelist',
        name: 'Duelist',
        tagline: 'Master the Seven Stances — Windstance, Vinestance, Flamestance & Ironstance.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Arena champions trained in Alethi swordplay and precision parries.',
        exampleArchetypes: 'Alethi Arena Champion, Swordmaster, Finesse Blademaster',
        talents: [
          {
            id: 'sl_flamestance',
            name: 'Flamestance & Vinestance',
            treeId: 'sl_warrior_duelist',
            treeName: 'Warrior — Duelist',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['vigilant_stance'], skills: [{ skill: 'light_weaponry', rank: 1 }] },
            summary: 'Shift stances for +1d4 offensive strike damage (Flame) or counter-riposte (Vine).',
            rules:
              'While in Flamestance, your melee Strikes deal +1d4 damage and Graze costs 0 Focus once per turn. While in Vinestance, when a foe misses you in melee, make an immediate Reactive Strike!',
          },
          {
            id: 'sl_master_duelist',
            name: 'Whirlwind Riposte',
            treeId: 'sl_warrior_duelist',
            treeName: 'Warrior — Duelist',
            category: 'heroic',
            actionCost: '1',
            prerequisites: { talents: ['sl_flamestance'], skills: [{ skill: 'athletics', rank: 2 }] },
            summary: 'Make an extra flourish Strike or disarm an opponent on an Opportunity.',
            rules:
              'Spend ▶ and 1 Focus to strike two adjacent foes in one sweeping arc; on an Opportunity, disarm their weapon or knock them Prone.',
          },
        ],
      },
      {
        id: 'warrior_shardbearer',
        name: 'Shardbearer',
        tagline: 'Master Deadeye or Radiant Shardblades, Shardplate & Half-Shards.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Elite warriors trained to wield — or fight against — Roshar’s ultimate weapons.',
        exampleArchetypes: 'Lighteyed Shardbearer, Plate Duelist, Shard-Hunter',
        talents: [
          {
            id: 'sl_shard_training',
            name: 'Shard Training',
            treeId: 'sl_warrior_shardbearer',
            treeName: 'Warrior — Shardbearer',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['vigilant_stance'], skills: [{ skill: 'heavy_weaponry', rank: 1 }] },
            summary: 'Gain Shardblade/Shardplate expertise, halve Deadeye summon time, & gain +1 Deflect with Heavy Armor/Half-Shards.',
            rules:
              'Gain Expertise with Shardblades & Half-Shards. Summoning a Deadeye Shardblade takes only ▶ (instead of 10 heartbeats/2 rounds), and while wearing Heavy Armor or Shardplate you ignore knockback.',
          },
          {
            id: 'sl_cleaving_arc',
            name: 'Shard Cleave',
            treeId: 'sl_warrior_shardbearer',
            treeName: 'Warrior — Shardbearer',
            category: 'heroic',
            actionCost: '2',
            prerequisites: { talents: ['sl_shard_training'], skills: [{ skill: 'heavy_weaponry', rank: 2 }] },
            summary: 'Sweep a greatsword or Shardblade through up to 3 enemies in reach!',
            rules:
              'Spend ▶▶ and 1 Focus to cleave up to 3 enemies within melee reach in a single sweeping Strike roll, dealing full weapon damage to every target hit.',
          },
        ],
      },
      {
        id: 'warrior_soldier',
        name: 'Soldier',
        tagline: 'Disciplined spear-fighters, shield-wall defenders, and Bridge Four veterans.',
        canonEras: ['war_of_reckoning', 'true_desolation', 'custom'],
        description: 'Battle-hardened infantry trained to survive chasms, volleys, and monstrous charges.',
        exampleArchetypes: 'Spearman, Shieldbearer, Bridge Four Veteran',
        talents: [
          {
            id: 'sl_combat_training',
            name: 'Combat Training',
            treeId: 'sl_warrior_soldier',
            treeName: 'Warrior — Soldier',
            category: 'heroic',
            actionCost: 'passive',
            prerequisites: { talents: ['vigilant_stance'] },
            summary: 'Once per turn, turn a missed weapon Strike into a Graze at zero Focus cost!',
            rules:
              'Your relentless drill pays off: once per turn when you miss a weapon Strike, you automatically Graze (dealing your Damage Die) without spending 1 Focus.',
            beginnerTip: 'Guaranteed damage every single round — widely considered a top Level 1 Warrior pick!',
          },
          {
            id: 'sl_formation_guard',
            name: 'Shield Wall & Reach',
            treeId: 'sl_warrior_soldier',
            treeName: 'Warrior — Soldier',
            category: 'heroic',
            actionCost: 'reaction',
            prerequisites: { talents: ['sl_combat_training'], skills: [{ skill: 'athletics', rank: 2 }] },
            summary: 'Protect an adjacent ally from harm and strike foes entering your spear’s Reach.',
            rules:
              'When an enemy enters your Reach (10 ft. with a spear/polearm) or attacks an adjacent ally, spend your Reaction (⚡) to make a Reactive Strike or impose Disadvantage on their attack.',
          },
        ],
      },
    ],
  },
];

export const ALL_STORMLIGHT_HEROIC_TALENTS: TalentDefinition[] = STORMLIGHT_HEROIC_PATHS.flatMap(
  (p) => [p.keyTalent, ...p.specialties.flatMap((s) => s.talents)]
);
