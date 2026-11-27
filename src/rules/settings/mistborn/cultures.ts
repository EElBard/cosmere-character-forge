import { CultureDefinition } from '../types';

export const MISTBORN_CULTURES: CultureDefinition[] = [
  // ======================== ERA 1 CULTURES ========================
  {
    id: 'central_dominance',
    name: 'Central Dominance (Luthadel)',
    eras: ['era1', 'custom'],
    region: 'Final Empire Heart',
    description:
      'The soot-stained imperial capital encircling Kredik Shaw — seat of the Lord Ruler, the Great Houses, massive canal districts, and bustling skaa markets.',
    exampleNames: ['Kelsier', 'Vin', 'Elend', 'Breeze', 'Hammond', 'Shan'],
    roleplayTip: 'You know Luthadel’s octants, noble house crests, keep patrols, and how to navigate thick night mists.',
  },
  {
    id: 'noble_house',
    name: 'Great House Nobility',
    eras: ['era1', 'custom'],
    region: 'Final Empire Aristocracy',
    description:
      'Raised in towering obsidian keeps amid ballroom intrigue, silk gowns, dueling etiquette, and ruthless house wars for atium contracts.',
    exampleNames: ['Straff', 'Valette', 'Cett', 'Penrod', 'Allrianne', 'Tindal'],
    roleplayTip: 'You know courtly etiquette, lineage politics, dueling etiquette, and how to spot subtle Soothing at a ball.',
  },
  {
    id: 'skaa_underground',
    name: 'Skaa Underground & Crews',
    eras: ['era1', 'custom'],
    region: 'Final Empire Underclass',
    description:
      'Thieving crews, clandestine skaa rebels, safehouse runners, and defiant artisans surviving beneath the Steel Ministry’s iron fist.',
    exampleNames: ['Dockson', 'Clubs', 'Lestibournes (Spook)', 'Camon', 'Yeden', 'Mennis'],
    roleplayTip: 'You speak street cant (including Eastern Street Slang!), spot Ministry informers, and know hidden rooftops.',
  },
  {
    id: 'terris_stewardship',
    name: 'Terris Stewardship & Keepers',
    eras: ['era1', 'custom'],
    region: 'Terris Dominance',
    description:
      'The proud, persecuted people of the northern mountains — outwardly poised stewards and scholars, secretly preserving forgotten religions and Feruchemy.',
    exampleNames: ['Sazed', 'Tindwyl', 'Kwaan', 'Alendi', 'Rasen', 'Vasha'],
    roleplayTip: 'You carry quiet dignity, encyclopedic knowledge, and a deep reverence for memory and history.',
  },
  {
    id: 'eastern_dominance',
    name: 'Eastern Dominance',
    eras: ['era1', 'custom'],
    region: 'Final Empire East (Urteau)',
    description:
      'Home to Urteau’s dry canals, colorful street slang, tough independent artisans, and fierce anti-noble sentiment.',
    exampleNames: ['Spook', 'Beldre', 'Quellion', 'Durn', 'Wasing'],
    roleplayTip: 'Known for clipped Eastern Street Slang ("Wasing the wanting of knowing") and fierce loyalty.',
  },
  {
    id: 'outer_dominances',
    name: 'Northern / Western / Southern Dominances',
    eras: ['era1', 'custom'],
    region: 'Final Empire Provinces',
    description:
      'Ash-blanketed plantation estates, mining towns near the Pits of Hathsin, and trade barges hauling grain and ore toward Luthadel.',
    exampleNames: ['Demoux', 'Mare', 'Fadrex', 'Yomen', 'Goradel'],
    roleplayTip: 'Practical, hardy, and deeply familiar with travel barges, garrison towns, and harsh ashfalls.',
  },
  {
    id: 'steel_ministry',
    name: 'Cantons & Steel Ministry',
    eras: ['era1', 'custom'],
    region: 'Imperial Bureaucracy',
    description:
      'Trained in the Cantons of Finance, Orthodoxy, Resource, or Inquisition — masters of law, contracts, tattoos of rank, and imperial logistics.',
    exampleNames: ['Kar', 'Marsh', 'Hoid-Clerk', 'Aradan', 'Gavel'],
    roleplayTip: 'You understand imperial ledgers, Canton checkpoints, legal loopholes, and Ministry hierarchy.',
  },

  // ======================== ERA 2 CULTURES ========================
  {
    id: 'elendel',
    name: 'Elendel Basin',
    eras: ['era2', 'custom'],
    region: 'Elendel Metropolis',
    description:
      'The gleaming industrial capital of Scadrial: electric trams, newspapers (broadsheets), towering steel-framed mansions, bustling canals, and constabulary precincts.',
    exampleNames: ['Waxillium', 'Marasi', 'Steris', 'Wayne', 'Claude', 'Edgard'],
    roleplayTip: 'You know Elendel’s eight octants, constabulary procedure, broadsheet gossip, and rail timetables.',
  },
  {
    id: 'the_roughs',
    name: 'The Roughs',
    eras: ['era2', 'custom'],
    region: 'Frontier Borderlands',
    description:
      'Dusty lawless frontier towns beyond the Basin’s lush rim — home to bounty hunters, iron-willed lawmen, stagecoach outlaws, and mining boomtowns.',
    exampleNames: ['Lessie', 'Miles', 'Telsin', 'Ranette', 'Bilming', 'Harms'],
    roleplayTip: 'You trust a quick draw over city lawyers, track trails across open scrub, and read a saloon room fast.',
  },
  {
    id: 'outer_cities',
    name: 'Outer Cities (Bilming, New Seran, Dulsing)',
    eras: ['era2', 'custom'],
    region: 'Basin Rim',
    description:
      'Ambitious industrial and port cities bristling under Elendel’s political dominance — hotbeds of invention, smuggling, and labor movements.',
    exampleNames: ['Jak', 'Handerwym', 'Allik-Contact', 'VenDell', 'Cora'],
    roleplayTip: 'Independent, pragmatic, and quick to notice Elendel elitism or smuggling opportunities.',
  },
  {
    id: 'terris_enclaves',
    name: 'Terris Enclaves',
    eras: ['era2', 'custom'],
    region: 'The Village & Northern Enclaves',
    description:
      'Tight-knit Terris communities preserving traditional dress, scholarly heritage, Feruchemical lineages, and peaceful philosophy in a modernizing world.',
    exampleNames: ['Dlavil-Hunter', 'Vennis', 'Telsin-Tutor', 'Gaven', 'Brenn'],
    roleplayTip: 'You value scholarship, community harmony, craftsmanship, and safeguarding Feruchemical heritage.',
  },
  {
    id: 'malwish',
    name: 'Malwish (Southern Scadrial)',
    eras: ['era2', 'custom'],
    region: 'Southern Hemisphere',
    description:
      'Masked airship navigators and pioneers of Ettmetal & Unsealed Feruchemical Medallions from the frigid southern continent.',
    exampleNames: ['Allik', 'Never', 'Kort', 'Varia', 'Soren'],
    roleplayTip: 'You wear a cultural mask in public, know airship mechanics, and understand Southern medallions & primers.',
  },
  {
    id: 'koloss_blooded_culture',
    name: 'Koloss-Blooded Tribes',
    eras: ['era2', 'custom'],
    region: 'Roughs Mountains & Outskirts',
    description:
      'Nomadic communities balancing fierce tribal traditions with life alongside human frontier towns — proud, direct, and valuing honest strength.',
    exampleNames: ['Human', 'Krag', 'Tora', 'Vex', 'Bram'],
    roleplayTip: 'Direct and unsentimental, navigating both Roughs prejudice and tight-knit family loyalty.',
  },

  // ======================== BOTH ERAS SUBCULTURES ========================
  {
    id: 'high_society',
    name: 'High Society',
    eras: ['era1', 'era2', 'custom'],
    region: 'Nobility & Aristocracy',
    description:
      'Galas, political salons, dynastic finance, and whispered alliances among the wealthiest families of Scadrial.',
    exampleNames: ['Ladrian', 'Venture', 'Harms', 'Tekiel', 'Cett'],
    roleplayTip: 'Gain instant fluency in etiquette, titles, high fashion, and leveraging noble patronage.',
  },
  {
    id: 'underworld',
    name: 'Underworld & Syndicates',
    eras: ['era1', 'era2', 'custom'],
    region: 'Criminal Networks',
    description:
      'Black-market metal dealers, thieves’ crews, speakeasies, Vanishers, and secret fences operating in the shadows.',
    exampleNames: ['Breeze', 'Wayne', 'Clubs', 'Mennis', 'Hoid-Informant'],
    roleplayTip: 'You know criminal codes, where to fence stolen goods, and how to buy rare metals off the books.',
  },
  {
    id: 'wayfarer',
    name: 'Wayfarer & Canal / Rail Runner',
    eras: ['era1', 'era2', 'custom'],
    region: 'Trade Routes',
    description:
      'Canal bargemen, railway guards, caravan scouts, and wandering performers who know every back road and border post.',
    exampleNames: ['Toby', 'Renn', 'Lira', 'Garrick', 'Sera'],
    roleplayTip: 'You always know the fastest route out of town and how to read weather, maps, and travelers.',
  },
  {
    id: 'kandra_homeland',
    name: 'Kandra Homeland',
    eras: ['era1', 'era2', 'custom'],
    region: 'The Pits / Hidden Caverns',
    description:
      'Normally exclusive to Kandra — intimate knowledge of Generations, the Contract, True Bodies, and Harmony’s covert network.',
    exampleNames: ['MeLaan', 'TenSoon', 'OreSeur', 'Milan', 'VenDell', 'Paalm'],
    roleplayTip: 'You think in centuries rather than years and know ancient truths buried beneath Scadrial.',
  },
];

export interface ExpertiseSuggestion {
  name: string;
  category: 'weapon' | 'armor' | 'utility';
  description: string;
  era?: ('era1' | 'era2' | 'custom')[];
}

export const EXPERTISE_SUGGESTIONS: ExpertiseSuggestion[] = [
  // Weapon Expertises
  {
    name: 'Obsidian & Glass Daggers',
    category: 'weapon',
    description: 'Unlocks Offhand & Quickdraw expert traits; non-metallic so Steel/Iron cannot Push or Pull them!',
  },
  {
    name: 'Dueling Cane',
    category: 'weapon',
    description: 'Unlocks Defensive trait — Brace without needing cover, classic Mistborn & Hazekiller weapon.',
  },
  {
    name: 'Revolvers & Pistols',
    category: 'weapon',
    era: ['era2', 'custom'],
    description: 'Unlocks Quickdraw / Deadly traits for Era 2 six-shooters, Vindication, and derringers.',
  },
  {
    name: 'Rifles & Shotguns',
    category: 'weapon',
    era: ['era2', 'custom'],
    description: 'Unlocks Deadly / Long-Range precision traits for lever-action rifles and scatterguns.',
  },
  {
    name: 'Unarmed Attacks',
    category: 'weapon',
    description: 'Unlocks Momentum & Agile strikes for Pewter Thugs, Brawlers, and Koloss-blooded fighters.',
  },
  {
    name: 'Heavy Blades & Shields',
    category: 'weapon',
    description: 'Unlocks Cumbersome mastery and Defensive traits on shields, greatswords, and polearms.',
  },
  {
    name: 'Coinshots & Thrown Projectiles',
    category: 'weapon',
    description: 'Expert accuracy when firing coins, throwing knives, or hazekiller darts.',
  },
  // Armor Expertises
  {
    name: 'Mistcloak & Light Armor',
    category: 'armor',
    description: 'Gain stealth & acrobatic ease when wearing mistcloaks, trench coats, or padded leather.',
  },
  {
    name: 'Hazekiller & Heavy Armor',
    category: 'armor',
    description: 'Ignore Cumbersome penalties on reinforced leather, aluminum-lined armor, or breastplates.',
  },
  // Utility Expertises
  {
    name: 'Metallurgy & Alloying',
    category: 'utility',
    description: 'Craft pure Allomantic vials, forge true metalminds, and spot impure or poisoned metals.',
  },
  {
    name: 'Criminal Investigation & Forensics',
    category: 'utility',
    description: 'Analyze crime scenes, ballistics, footprints, and legal procedure like an Elendel constable.',
  },
  {
    name: 'Firearms & Gunsmithing',
    category: 'utility',
    era: ['era2', 'custom'],
    description: 'Repair, modify, and prototype custom Era 2 firearms and aluminum ammunition.',
  },
  {
    name: 'High Society & Court Etiquette',
    category: 'utility',
    description: 'Navigate noble balls, trade houses, heraldry, and aristocratic political leverage.',
  },
  {
    name: 'Locksmithing & Security',
    category: 'utility',
    description: 'Bypass vault tumblers, safe mechanisms, alarm wires, and keep guard rotations.',
  },
  {
    name: 'Field Surgery & Toxicology',
    category: 'utility',
    description: 'Treat gunshot trauma, bleeding injuries, and identify Scadrian poisons.',
  },
  {
    name: 'Airships & Mechanical Engineering',
    category: 'utility',
    era: ['era2', 'custom'],
    description: 'Operate, navigate, and repair Southern Malwish airships, trains, and steamworks.',
  },
  {
    name: 'Cosmere & Metallic Lore',
    category: 'utility',
    description: 'Deep academic mastery of the 16 metals, Shards, Terris prophecies, and Realmatic theory.',
  },
  {
    name: 'Disguise & Forgery',
    category: 'utility',
    description: 'Craft convincing false identities, forged Canton/Elendel papers, and theatrical costumes.',
  },
  {
    name: 'Military Tactics & Logistics',
    category: 'utility',
    description: 'Plan ambushes, coordinate squads, estimate supply needs, and fortify safehouses.',
  },
];
