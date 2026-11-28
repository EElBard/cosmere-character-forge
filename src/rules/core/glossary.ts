export interface GlossaryEntry {
  term: string;
  category: 'core' | 'combat' | 'mistborn' | 'stormlight' | 'character';
  short: string;
  detail: string;
}

export const COSMERE_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Skill Test (d20 + Skill)',
    category: 'core',
    short: 'Roll a 20-sided die + your Skill Modifier to beat a Difficulty Class (DC).',
    detail:
      'Nearly everything in the Cosmere RPG uses one clean roll: 1d20 + Skill Rank + Linked Attribute. If your total equals or beats the DC (typically 10 Easy, 15 Moderate, 20 Hard) or an enemy’s Defense, you succeed!',
  },
  {
    term: 'Plot Die (Raise the Stakes)',
    category: 'core',
    short: 'A special 6-sided die that adds dramatic Opportunities or Complications.',
    detail:
      'When stakes are high, roll the Plot Die alongside your d20. Two sides are Blank, two show Opportunity (O — extra perk, crit, or +1 Focus), and two show Complication (+2 or +4 bonus to your roll, PLUS a story twist chosen by the GM!).',
  },
  {
    term: 'Three Realms (Physical, Cognitive, Spiritual)',
    category: 'core',
    short: 'Every attribute, skill, and defense belongs to one of the Cosmere’s three realms.',
    detail:
      'Physical (Strength + Speed) governs Health, Movement, and physical attacks. Cognitive (Intellect + Willpower) governs Focus, crafting, lore, and mental resistance. Spiritual (Awareness + Presence) governs Investiture, perception, and social influence.',
  },
  {
    term: 'Defenses (Physical / Cognitive / Spiritual)',
    category: 'combat',
    short: 'Instead of one Armor Class, you have 3 defenses equal to 10 + that realm’s two attributes.',
    detail:
      'Weapon strikes usually target Physical Defense (10 + STR + SPD). Mind tricks and fear target Cognitive Defense (10 + INT + WIL). Persuasion, deceit, and social manipulation target Spiritual Defense (10 + AWA + PRE).',
  },
  {
    term: 'Deflect',
    category: 'combat',
    short: 'Armor reduces damage directly instead of making you harder to hit.',
    detail:
      'Subtract your Deflect value from incoming impact, keen, and energy damage. A leather coat gives Deflect 1; heavier armor or Pewter burning increases it further.',
  },
  {
    term: 'Fast Turn vs. Slow Turn',
    category: 'combat',
    short: 'No initiative rolls! Choose a Fast Turn (2 actions, go first) or Slow Turn (3 actions, go later).',
    detail:
      'Each round, order is always: Fast PCs → Fast NPCs → Slow PCs → Slow NPCs. You can switch between Fast and Slow every single round, and you always get 1 Reaction per round.',
  },
  {
    term: 'Focus',
    category: 'core',
    short: 'Your tactical stamina pool (2 + Willpower) for maneuvers, Dodging, Grazing, and talents.',
    detail:
      'Spend 1 Focus to Dodge an attack, Aid an ally, Graze on a missed attack (dealing damage die only), resist social influence, or trigger Path talents. Recovers on rests or when spending an Opportunity!',
  },
  {
    term: 'Graze',
    category: 'combat',
    short: 'Missed an attack? Spend 1 Focus to still deal your weapon’s damage die.',
    detail:
      'Even if your d20 misses an enemy’s Physical Defense, you can spend 1 Focus to turn it into a Grazing blow — dealing the rolled damage die (without adding your skill modifier). No more wasted combat turns!',
  },
  {
    term: 'Investiture',
    category: 'mistborn',
    short: 'The magical energy pool (2 + higher of Awareness or Presence) fueling Allomancy & powers.',
    detail:
      'Allomancers spend Investiture when Burning or Flaring metals, and refill it by using the Drink Vial action (1▶). Feruchemists instead store and tap Charges inside worn metalminds.',
  },
  {
    term: 'Allomancy (Burning Metals)',
    category: 'mistborn',
    short: 'Swallow flakes of a specific metal and "burn" them for bursts of supernatural power.',
    detail:
      'Uses the Allomancy (WIL) skill and Investiture. Mistings burn 1 metal; Mistborn (Era 1) can burn all available metals. Metals fuel feats like Steelpushing coins, Pewter strength, Tin senses, or Zinc/Brass emotional manipulation.',
  },
  {
    term: 'Feruchemy (Metalminds)',
    category: 'mistborn',
    short: 'Store your own traits (speed, health, weight, memory) in metal jewelry, then tap them later.',
    detail:
      'Uses the Feruchemy (INT) skill. Unlike Allomancy, Feruchemy is end-neutral: Store a trait during downtime (accepting a brief drawback) to gain Charges in your metalmind, then Tap those Charges later for superhuman surges!',
  },
  {
    term: 'Twinborn & Compounding',
    category: 'mistborn',
    short: 'Era 2 Metalborn with 1 Allomantic + 1 Feruchemical power — matching metals unlock Compounding!',
    detail:
      'Different metals unlock Alloyed Resonance (synergistic combos like Wax’s Steelpushing + Iron Weight). Matching metals (like Miles’s Gold/Gold) unlock Compounding — burning your own charged metalmind for explosive multiplied power!',
  },
  {
    term: 'Nascent vs. Full Powers',
    category: 'mistborn',
    short: 'New Level 1 Metalborn start with intuitive Nascent powers and unlock Full Powers via Goals.',
    detail:
      'Just like Vin unconsciously Soothing people before Kelsier trained her, fresh Metalborn start with Nascent abilities and a "Train Your Power" or "Construct Your Metalmind" goal. Higher-level characters or Runaway/Keeper kits begin with Full Powers already unlocked!',
  },
  {
    term: 'Hemalurgy & Medallions',
    category: 'mistborn',
    short: 'Forbidden metal spikes that steal powers, and Southern Scadrian medallions that share Feruchemy.',
    detail:
      'Hemalurgic spikes grant stolen powers at dark spiritual cost (usually GM story rewards). Unsealed Feruchemical Medallions crafted by the Malwish let anyone tap stored Feruchemical charges.',
  },
  {
    term: 'Expertises',
    category: 'character',
    short: 'What your character KNOWS — languages, cultures, weapon mastery traits, and trades.',
    detail:
      'You start with 2 Cultural Expertises plus bonus Expertises equal to your Intellect. Cultural expertises grant languages and local knowledge; Weapon/Armor expertises unlock special Expert Traits like Deadly, Defensive, or Quickdraw!',
  },
  {
    term: 'Paths & Multiclassing',
    category: 'character',
    short: 'Flexible talent trees with zero multiclass penalties!',
    detail:
      'Pick any Heroic Path or Metalborn Path at Level 1. Whenever you earn a new Talent, you can advance deeper in your starting path OR take the Key Talent of any other Heroic Path to blend archetypes freely (e.g., Coinshot + Gunslinger + Investigator!). Note: you can only belong to ONE Metalborn Path.',
  },
  {
    term: 'Tiers of Play (1–4)',
    category: 'character',
    short: 'Levels 1–5 (Tier 1), 6–10 (Tier 2), 11–15 (Tier 3), 16–20 (Tier 4).',
    detail:
      'Entering a new Tier at levels 6, 11, and 16 raises your Max Skill Rank, adds your Strength again to Max Health, and grants a free Ancestry Bonus Talent!',
  },
  {
    term: 'Goals, Purpose & Obstacle',
    category: 'character',
    short: 'Your character’s heart, flaw, and active story milestones that unlock rewards.',
    detail:
      'Purpose is what drives you forward; Obstacle is the flaw holding you back; Goals are concrete quests tracked in steps (like mastering a metal, speaking Radiant Ideals, or uncovering a conspiracy).',
  },
  {
    term: 'Stormlight & Spheres (Roshar)',
    category: 'stormlight',
    short: 'Glowing gemstone coins recharged by Highstorms that fuel Surgebinding and Fabrials.',
    detail:
      'On Roshar, money and magic are the same thing: glass spheres housing diamond, garnet, ruby, amethyst, or emerald gems (measured in Chips, Marks, and Broams). Knights Radiant inhale Stormlight (▶ Breathe Stormlight) from infused spheres to refill their Investiture pool.',
  },
  {
    term: 'Knights Radiant & Ideals',
    category: 'stormlight',
    short: 'Nine playable Radiant Orders powered by a Nahel spren bond and sworn moral Oaths.',
    detail:
      'Characters typically begin a Radiant Path at Level 2+ (or plan ahead at Level 1, especially with the Prisoner kit). Speaking the 1st Ideal unlocks Stormlight breathing, Enhance, and Regenerate; the 2nd Ideal unlocks your Order’s two Surges; the 3rd Ideal grants a living morphable Shardblade; and the 4th Ideal grants living Shardplate!',
  },
  {
    term: 'Surgebinding & the 10 Surges',
    category: 'stormlight',
    short: 'Ten fundamental magical skills — each Radiant Order masters two Surges.',
    detail:
      'Each Surge acts like a skill tied to a specific attribute: Tension (STR), Abrasion (SPD), Division (INT), Transportation (INT), Cohesion (WIL), Transformation (WIL), Gravitation (AWA), Progression (AWA), Adhesion (PRE), and Illumination (PRE).',
  },
  {
    term: 'Shardblades & Shardplate',
    category: 'stormlight',
    short: 'Legendary soul-severing blades (2d8 spirit) and living/gem-powered armor (Deflect 5, +2 STR/SPD).',
    detail:
      'Deadeye Shards are priceless relics won by Duelists and Shardbearers (taking 10 heartbeats to summon a Deadeye Blade). Radiant Shards bond directly to your spren at the 3rd and 4th Ideals — summoning instantly and reshaping into any weapon or protecting allies!',
  },
  {
    term: 'Singers & Changing Forms',
    category: 'stormlight',
    short: 'Roshar’s native people who hear the Rhythms and bond spren during a Highstorm to change Forms.',
    detail:
      'Singer characters start with Change Form and unlock forms like Warform (+1 STR, Deflect 1 carapace), Nimbleform (+1 SPD), Workform (+1 WIL, ignore Exhaustion), Scholarform (+1 INT), Envoyform (all languages), and Regals / Forms of Power (Direform, Stormform, Nightform).',
  },
  {
    term: 'Fabrials & Shadesmar',
    category: 'stormlight',
    short: 'Spren-powered Roshar inventions (Spanreeds, Painrials, Soulcasters) and the Cognitive Realm.',
    detail:
      'Artifabrians craft Fabrials using trapped spren and infused gemstones. Shadesmar is the mirrored Cognitive Realm of dark glass beads and glowing spren cities — accessed via the Surge of Transportation or Oathgates.',
  },
];
