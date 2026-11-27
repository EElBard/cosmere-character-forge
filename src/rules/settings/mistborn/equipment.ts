import { CharacterArmor, CharacterItem, CharacterWeapon, MistbornEra } from '../../core/types';
import { StartingKitDefinition } from '../types';

// ============================================================================
// Scadrial Armory Catalog (Era 1 & Era 2)
// ============================================================================

export const SCADRIAL_WEAPONS: (Omit<CharacterWeapon, 'id' | 'equipped'> & {
  costBoxings: number;
  eras: MistbornEra[];
})[] = [
  // Era 1 & Both Eras Melee
  {
    name: 'Obsidian Glass Dagger',
    skill: 'light_weaponry',
    damageDie: '1d4',
    damageType: 'keen',
    range: 'Melee (Thrown 20/40 ft.)',
    traits: ['Non-Metallic', 'Discreet', 'Fragile'],
    expertTrait: 'Offhand & Quickdraw',
    costBoxings: 6,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Cannot be Steelpushed or Ironpulled! Standard Mistborn & Hazekiller sidearm.',
  },
  {
    name: 'Weighted Dueling Cane',
    skill: 'light_weaponry',
    damageDie: '1d6',
    damageType: 'impact',
    range: 'Melee',
    traits: ['Non-Metallic', 'Discreet'],
    expertTrait: 'Defensive (Brace without cover)',
    costBoxings: 8,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Hardwood staff favored by Wayne, Vin, and noble bodyguards.',
  },
  {
    name: 'Steel Shortsword / Rapier',
    skill: 'light_weaponry',
    damageDie: '1d6',
    damageType: 'keen',
    range: 'Melee',
    traits: ['Quickdraw'],
    expertTrait: 'Offhand',
    costBoxings: 12,
    eras: ['era1', 'era2', 'custom'],
  },
  {
    name: 'Hazekiller Hardwood Shield & Club',
    skill: 'heavy_weaponry',
    damageDie: '1d8',
    damageType: 'impact',
    range: 'Melee',
    traits: ['Non-Metallic', 'Defensive'],
    expertTrait: 'Momentum',
    costBoxings: 14,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Zero metal components — safe against Lurchers and Coinshots.',
  },
  {
    name: 'Koloss Greatsword',
    skill: 'heavy_weaponry',
    damageDie: '2d6',
    damageType: 'keen',
    range: 'Melee (Reach 10 ft.)',
    traits: ['Two-Handed', 'Cumbersome [STR 4]'],
    expertTrait: 'Deadly',
    costBoxings: 35,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Massive crude iron slab — iconic for Pewter Thugs & Koloss-Blooded.',
  },
  {
    name: 'Obsidian Axe / Polearm',
    skill: 'heavy_weaponry',
    damageDie: '1d10',
    damageType: 'keen',
    range: 'Melee (Reach 10 ft.)',
    traits: ['Non-Metallic', 'Two-Handed'],
    expertTrait: 'Deadly',
    costBoxings: 18,
    eras: ['era1', 'custom'],
  },
  {
    name: 'Coin Pouch (Allomantic Coinshot)',
    skill: 'allomancy',
    damageDie: '1d6',
    damageType: 'impact',
    range: 'Metallic Art Range (25–150 ft.)',
    traits: ['Steel Allomancy Only', 'Discreet'],
    expertTrait: 'Deadly (with Coin Sharpshooter)',
    ammo: 20,
    maxAmmo: 20,
    costBoxings: 2,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Requires Steel Allomancy. Uses Allomancy (WIL) to attack!',
  },
  {
    name: 'Crossbow (Hardwood)',
    skill: 'light_weaponry',
    damageDie: '1d8',
    damageType: 'keen',
    range: '80/240 ft.',
    traits: ['Two-Handed', 'Loaded [1]', 'Non-Metallic'],
    expertTrait: 'Deadly',
    ammo: 1,
    maxAmmo: 1,
    costBoxings: 20,
    eras: ['era1', 'custom'],
  },
  // Era 2 Firearms & Explosives
  {
    name: 'Elendel Six-Shot Revolver',
    skill: 'light_weaponry',
    damageDie: '1d8',
    damageType: 'keen',
    range: '40/120 ft.',
    traits: ['Firearm', 'Loaded [6]', 'Loud'],
    expertTrait: 'Quickdraw',
    ammo: 6,
    maxAmmo: 6,
    costBoxings: 18,
    eras: ['era2', 'custom'],
    notes: 'Standard Elendel Basin & Roughs sidearm.',
  },
  {
    name: 'Heavy Custom Revolver (Vindication-Class)',
    skill: 'light_weaponry',
    damageDie: '1d10',
    damageType: 'keen',
    range: '50/150 ft.',
    traits: ['Firearm', 'Loaded [6]', 'Loud', 'Kickback'],
    expertTrait: 'Deadly',
    ammo: 6,
    maxAmmo: 6,
    costBoxings: 40,
    eras: ['era2', 'custom'],
    notes: 'Handcrafted Ranette-grade custom piece built for Coinshot or Roughs legends.',
  },
  {
    name: 'Pocket Derringer',
    skill: 'light_weaponry',
    damageDie: '1d6',
    damageType: 'keen',
    range: '20/50 ft.',
    traits: ['Firearm', 'Discreet', 'Loaded [2]'],
    expertTrait: 'Offhand',
    ammo: 2,
    maxAmmo: 2,
    costBoxings: 12,
    eras: ['era2', 'custom'],
  },
  {
    name: 'Lever-Action Rifle',
    skill: 'heavy_weaponry',
    damageDie: '1d10',
    damageType: 'keen',
    range: '120/400 ft.',
    traits: ['Firearm', 'Two-Handed', 'Loaded [8]', 'Loud'],
    expertTrait: 'Deadly',
    ammo: 8,
    maxAmmo: 8,
    costBoxings: 28,
    eras: ['era2', 'custom'],
  },
  {
    name: 'Double-Barrel Scattergun (Shotgun)',
    skill: 'heavy_weaponry',
    damageDie: '2d6',
    damageType: 'impact',
    range: '20/60 ft.',
    traits: ['Firearm', 'Two-Handed', 'Loaded [2]', 'Blast [10 ft. Cone]'],
    expertTrait: 'Momentum',
    ammo: 2,
    maxAmmo: 2,
    costBoxings: 26,
    eras: ['era2', 'custom'],
  },
  {
    name: 'Aluminum-Jacketed Hazekiller Pistol',
    skill: 'light_weaponry',
    damageDie: '1d8',
    damageType: 'keen',
    range: '40/120 ft.',
    traits: ['Firearm', 'Aluminum (Immune to Steel/Iron!)', 'Loaded [6]'],
    expertTrait: 'Deadly',
    ammo: 6,
    maxAmmo: 6,
    costBoxings: 65,
    eras: ['era2', 'custom'],
    notes: 'Cannot be deflected by Coinshots or pulled by Lurchers!',
  },
  {
    name: 'Primed Dynamite / Grenade',
    skill: 'light_weaponry',
    damageDie: '2d8',
    damageType: 'energy',
    range: 'Thrown 30 ft.',
    traits: ['Consumable', 'Blast [15 ft.]', 'Loud'],
    ammo: 1,
    maxAmmo: 1,
    costBoxings: 15,
    eras: ['era2', 'custom'],
  },
];

export const SCADRIAL_ARMOR: (Omit<CharacterArmor, 'id' | 'equipped'> & {
  costBoxings: number;
  eras: MistbornEra[];
})[] = [
  {
    name: 'Mistcloak',
    deflect: 1,
    traits: ['Non-Metallic', 'Stealth in Mists (Advantage)'],
    expertTrait: 'Silent Tassels',
    costBoxings: 12,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Iconic tasseled cloak of Mistborn & Mistings — breaks up your silhouette in night mists.',
  },
  {
    name: 'Reinforced Duster / Leather Trench Coat',
    deflect: 1,
    traits: ['Non-Metallic', 'Presentable'],
    expertTrait: 'Concealed Holsters',
    costBoxings: 10,
    eras: ['era1', 'era2', 'custom'],
  },
  {
    name: 'Padded Hazekiller Brigandine',
    deflect: 2,
    traits: ['Non-Metallic'],
    expertTrait: 'Agile Fit',
    costBoxings: 24,
    eras: ['era1', 'era2', 'custom'],
    notes: 'Tough layered hide and bone plates — immune to Steel/Iron pulls.',
  },
  {
    name: 'Aluminum-Lined Hat / Cap',
    deflect: 0,
    traits: ['Emotional Shield (Immune to Zinc/Brass Allomancy!)'],
    costBoxings: 35,
    eras: ['era2', 'custom'],
    notes: 'Wear stylishly beneath a bowler or fedora to block Rioters and Soothers completely!',
  },
  {
    name: 'Steel-Plated Breastplate / Riot Vest',
    deflect: 3,
    traits: ['Metallic (Warning vs Allomancers!)', 'Cumbersome [STR 3]'],
    expertTrait: 'Deflect +1 vs Firearms',
    costBoxings: 45,
    eras: ['era1', 'era2', 'custom'],
  },
];

export const SCADRIAL_GEAR_SHOP: (Omit<CharacterItem, 'id'> & {
  costBoxings: number;
  eras: MistbornEra[];
})[] = [
  { name: 'Common Metal Vial (Alcohol + Flakes)', quantity: 1, category: 'vial', description: 'Refills Investiture when drunk (1▶).', costBoxings: 1, eras: ['era1', 'era2', 'custom'] },
  { name: 'Rare Metal Vial (Gold/Electrum/Bendalloy/Cadmium)', quantity: 1, category: 'vial', description: 'High-purity alloy vial for rare metals.', costBoxings: 12, eras: ['era1', 'era2', 'custom'] },
  { name: 'Mistborn Multi-Metal Vial', quantity: 1, category: 'vial', description: 'Balanced blend of all 8 basic Era 1 metals.', costBoxings: 8, eras: ['era1', 'custom'] },
  { name: 'Atium Bead (Priceless)', quantity: 1, category: 'vial', description: 'Single bead of God Metal — grants precognition for a brief furious burst.', costBoxings: 150, eras: ['era1', 'custom'] },
  { name: 'Custom Metalmind Jewelry (Ring / Bracer / Earring)', quantity: 1, category: 'metalmind', description: 'Pure Feruchemical metalmind storing up to 5 charges.', charges: 3, maxCharges: 5, costBoxings: 10, eras: ['era1', 'era2', 'custom'] },
  { name: 'Lockpicks & Burglar’s Roll', quantity: 1, category: 'gear', description: 'Tools for Thievery tests on doors and house safes.', costBoxings: 8, eras: ['era1', 'era2', 'custom'] },
  { name: 'Surgeon’s Field Kit', quantity: 1, category: 'gear', description: 'Bandages, sutures, and antiseptics for Medicine tests.', costBoxings: 10, eras: ['era1', 'era2', 'custom'] },
  { name: 'Metallurgist’s Assay & Vial Kit', quantity: 1, category: 'gear', description: 'Scales, crucibles, and distilled spirits for crafting pure vials.', costBoxings: 14, eras: ['era1', 'era2', 'custom'] },
  { name: 'Constable’s Forensics & Magnifier Kit', quantity: 1, category: 'gear', description: 'Magnifying glass, ink powder, and notebooks for Deduction.', costBoxings: 12, eras: ['era2', 'custom'] },
  { name: 'Disguise & Hat Trunk', quantity: 1, category: 'gear', description: 'Wigs, makeup, fake Canton/Elendel papers, and three distinct hats.', costBoxings: 10, eras: ['era1', 'era2', 'custom'] },
  { name: 'Grappling Rope & Pitons (50 ft.)', quantity: 1, category: 'gear', description: 'Silent climbing rope for non-Allomancers and heist crews.', costBoxings: 4, eras: ['era1', 'era2', 'custom'] },
  { name: 'Malwish Unsealed Weight Medallion (GM Reward)', quantity: 1, category: 'medallion', description: 'Southern Scadrian medallion allowing anyone to Tap Iron Weight.', charges: 4, maxCharges: 4, costBoxings: 120, eras: ['era2', 'custom'] },
];

// ============================================================================
// 7 Official Mistborn Handbook Starting Kits (Era 1 & Era 2 Variants)
// ============================================================================

export const MISTBORN_STARTING_KITS: StartingKitDefinition[] = [
  {
    id: 'artisan',
    name: 'Artisan Kit',
    tagline: 'Craftspeople, metallurgists, gunsmiths, and skilled tradesfolk.',
    description: 'Packed with precision tools, sturdy work gear, and extra spending boxings.',
    boxings: 25,
    clips: 5,
    era1Weapons: [
      { name: 'Heavy Hammer / Cane', skill: 'light_weaponry', damageDie: '1d6', damageType: 'impact', range: 'Melee', traits: ['Improvised-Friendly'], equipped: true },
    ],
    era2Weapons: [
      { name: 'Pocket Derringer', skill: 'light_weaponry', damageDie: '1d6', damageType: 'keen', range: '20/50 ft.', traits: ['Firearm', 'Discreet', 'Loaded [2]'], ammo: 2, maxAmmo: 2, equipped: true },
    ],
    armor: [
      { name: 'Heavy Leather Apron & Coat', deflect: 1, traits: ['Non-Metallic'], equipped: true },
    ],
    era1Items: [
      { name: 'Artisan’s / Metallurgist’s Tool Roll', quantity: 1, category: 'gear', description: 'Advantage on basic Crafting repairs and metal purity checks.' },
      { name: 'Oil Lantern & Flint', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 2, category: 'vial' },
    ],
    era2Items: [
      { name: 'Gunsmith & Mechanic’s Tool Case', quantity: 1, category: 'gear', description: 'Precision wrenches, calipers, and reloading press.' },
      { name: 'Electric Pocket Torch', quantity: 1, category: 'gear' },
      { name: 'Box of Revolver Ammo (24)', quantity: 1, category: 'gear' },
    ],
  },
  {
    id: 'keeper',
    name: 'Keeper Kit (Unlocks Feruchemy Metalmind!)',
    tagline: 'Terris scholars and trained Feruchemists who begin with forged metalminds.',
    description: 'Includes scholarly robes, historical codices, and — crucially — AUTOMATICALLY completes your starting "Construct Your Metalmind" goal if you are a Feruchemist, Ferring, or Twinborn!',
    boxings: 15,
    clips: 0,
    completesFeruchemyGoal: true,
    era1Weapons: [
      { name: 'Hardwood Walking Staff', skill: 'heavy_weaponry', damageDie: '1d6', damageType: 'impact', range: 'Melee', traits: ['Non-Metallic', 'Defensive'], equipped: true },
    ],
    era2Weapons: [
      { name: 'Weighted Dueling Cane', skill: 'light_weaponry', damageDie: '1d6', damageType: 'impact', range: 'Melee', traits: ['Non-Metallic', 'Discreet'], equipped: true },
    ],
    armor: [
      { name: 'Layered Terris Robes / Travelling Coat', deflect: 1, traits: ['Non-Metallic', 'Presentable'], equipped: true },
    ],
    era1Items: [
      { name: 'Forged Terris Metalmind Bracers (Charged)', quantity: 1, category: 'metalmind', description: 'Completes "Construct Your Metalmind" goal — starts with Full Feruchemy unlocked!' },
      { name: 'Encyclopedia & Rubbing Charcoal Kit', quantity: 1, category: 'gear' },
      { name: 'Field Medicine Pouch', quantity: 1, category: 'gear' },
    ],
    era2Items: [
      { name: 'Forged Metalmind Rings & Cufflinks (Charged)', quantity: 1, category: 'metalmind', description: 'Completes "Construct Your Metalmind" goal — starts with Full Feruchemy unlocked!' },
      { name: 'Terris Historical Codex & Journal', quantity: 1, category: 'gear' },
      { name: 'Pocket Watch & Compass', quantity: 1, category: 'gear' },
    ],
  },
  {
    id: 'mercenary',
    name: 'Mercenary Kit',
    tagline: 'Bodyguards, Hazekillers, Roughs lawmen, and battle-ready fighters.',
    description: 'Heaviest starting protection and reliable combat weaponry right out of the gate.',
    boxings: 18,
    clips: 0,
    era1Weapons: [
      { name: 'Hazekiller Hardwood Staff / Longspear', skill: 'heavy_weaponry', damageDie: '1d8', damageType: 'impact', range: 'Melee (Reach 10 ft.)', traits: ['Non-Metallic', 'Two-Handed'], expertTrait: 'Defensive', equipped: true },
      { name: 'Obsidian Glass Dagger', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Fragile'], equipped: true },
    ],
    era2Weapons: [
      { name: 'Elendel Six-Shot Revolver', skill: 'light_weaponry', damageDie: '1d8', damageType: 'keen', range: '40/120 ft.', traits: ['Firearm', 'Loaded [6]', 'Loud'], ammo: 6, maxAmmo: 6, equipped: true },
      { name: 'Lever-Action Rifle', skill: 'heavy_weaponry', damageDie: '1d10', damageType: 'keen', range: '120/400 ft.', traits: ['Firearm', 'Two-Handed', 'Loaded [8]'], ammo: 8, maxAmmo: 8, equipped: false },
    ],
    armor: [
      { name: 'Padded Hazekiller Brigandine', deflect: 2, traits: ['Non-Metallic'], equipped: true },
    ],
    era1Items: [
      { name: 'Bedroll, Rations & Ash-Cloak', quantity: 1, category: 'gear' },
      { name: 'Whetstone & Bandages', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 3, category: 'vial' },
    ],
    era2Items: [
      { name: 'Bandolier & 36 Spare Rounds', quantity: 1, category: 'gear' },
      { name: 'Handcuffs & Rope (50 ft.)', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 3, category: 'vial' },
    ],
  },
  {
    id: 'noble',
    name: 'Noble Kit',
    tagline: 'Highborn scions, wealthy sponsors, ballroom duelists, and diplomats.',
    description: 'Finest attire, deep coin purse (50 boxings!), and courtly weapons.',
    boxings: 50,
    clips: 0,
    era1Weapons: [
      { name: 'Ornate Steel Rapier', skill: 'light_weaponry', damageDie: '1d6', damageType: 'keen', range: 'Melee', traits: ['Quickdraw', 'Presentable'], equipped: true },
      { name: 'Concealed Obsidian Dagger', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Discreet'], equipped: false },
    ],
    era2Weapons: [
      { name: 'Engraved Pearl-Grip Revolver', skill: 'light_weaponry', damageDie: '1d8', damageType: 'keen', range: '40/120 ft.', traits: ['Firearm', 'Loaded [6]', 'Presentable'], ammo: 6, maxAmmo: 6, equipped: true },
      { name: 'Silver-Capped Dueling Cane', skill: 'light_weaponry', damageDie: '1d6', damageType: 'impact', range: 'Melee', traits: ['Discreet'], equipped: false },
    ],
    armor: [
      { name: 'Tailored Silk-Lined Noble Coat', deflect: 1, traits: ['Presentable', 'Non-Metallic'], equipped: true },
    ],
    era1Items: [
      { name: 'House Signet Ring & Ballroom Attire', quantity: 1, category: 'gear' },
      { name: 'Fine Brandy & Crystal Metal Vials', quantity: 4, category: 'vial' },
      { name: 'Coin Pouch (40 Boxings for Coinshots)', quantity: 1, category: 'gear' },
    ],
    era2Items: [
      { name: 'High-Society Wardrobe & Calling Cards', quantity: 1, category: 'gear' },
      { name: 'Aluminum-Lined Dress Hat (Optional Heirloom)', quantity: 1, category: 'gear', description: 'Discuss with GM whether aluminum lining is installed.' },
      { name: 'Pure Metal Vials', quantity: 4, category: 'vial' },
    ],
  },
  {
    id: 'researcher',
    name: 'Researcher Kit',
    tagline: 'Academics, detectives, surgeons, and Metallic Arts theorists.',
    description: 'Equipped with investigative tools, medical supplies, and reference manuals.',
    boxings: 22,
    clips: 0,
    era1Weapons: [
      { name: 'Dueling Cane', skill: 'light_weaponry', damageDie: '1d6', damageType: 'impact', range: 'Melee', traits: ['Non-Metallic'], equipped: true },
    ],
    era2Weapons: [
      { name: 'Constable’s Compact Revolver', skill: 'light_weaponry', damageDie: '1d8', damageType: 'keen', range: '40/120 ft.', traits: ['Firearm', 'Loaded [6]'], ammo: 6, maxAmmo: 6, equipped: true },
    ],
    armor: [
      { name: 'Heavy Wool Investigator’s Coat', deflect: 1, traits: ['Non-Metallic', 'Deep Pockets'], equipped: true },
    ],
    era1Items: [
      { name: 'Scholar’s Leather Satchel, Ink & Journals', quantity: 1, category: 'gear' },
      { name: 'Surgeon’s Field Kit & Magnifying Lens', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 2, category: 'vial' },
    ],
    era2Items: [
      { name: 'Forensics & Assay Case (Magnifier, Vials, Powders)', quantity: 1, category: 'gear' },
      { name: 'Surgeon’s Field Kit', quantity: 1, category: 'gear' },
      { name: 'Elendel Broadsheets & Map Atlas', quantity: 1, category: 'gear' },
    ],
  },
  {
    id: 'runaway',
    name: 'Runaway Kit (Unlocks Full Allomancy!)',
    tagline: 'Street-hardened Metalborn, escaped skaa Mistings, or fugitive Mistborn.',
    description: 'Travel light with a Mistcloak and metal vials — and AUTOMATICALLY completes your starting "Train Your Power" goal if you are a Misting, Mistborn, or Twinborn!',
    boxings: 12,
    clips: 5,
    completesAllomancyGoal: true,
    era1Weapons: [
      { name: 'Obsidian Glass Daggers (Pair)', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Offhand', 'Discreet'], equipped: true },
      { name: 'Coinshot Pouch (20 Clips)', skill: 'allomancy', damageDie: '1d6', damageType: 'impact', range: 'Metallic Art Range', traits: ['Steel Allomancy'], ammo: 20, maxAmmo: 20, equipped: true },
    ],
    era2Weapons: [
      { name: 'Worn Frontier Revolver', skill: 'light_weaponry', damageDie: '1d8', damageType: 'keen', range: '40/120 ft.', traits: ['Firearm', 'Loaded [6]'], ammo: 6, maxAmmo: 6, equipped: true },
      { name: 'Obsidian Glass Dagger', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Discreet'], equipped: true },
    ],
    armor: [
      { name: 'Weathered Mistcloak / Duster', deflect: 1, traits: ['Non-Metallic', 'Stealth in Mists'], equipped: true },
    ],
    era1Items: [
      { name: 'Trained Allomancer’s Belt (6 Metal Vials)', quantity: 6, category: 'vial', description: 'Completes "Train Your Power" goal — starts with Full Allomancy unlocked!' },
      { name: 'Rooftop Climbing Gloves & Dark Scarf', quantity: 1, category: 'gear' },
    ],
    era2Items: [
      { name: 'Trained Allomancer’s Belt (6 Metal Vials)', quantity: 6, category: 'vial', description: 'Completes "Train Your Power" goal — starts with Full Allomancy unlocked!' },
      { name: 'Coin Pouch & Spare Revolver Cylinder', quantity: 1, category: 'gear' },
    ],
  },
  {
    id: 'underworld',
    name: 'Underworld Kit',
    tagline: 'Crew thieves, spies, smugglers, and shadow brokers.',
    description: 'Everything needed for breaking into High House vaults or Elendel warehouses.',
    boxings: 20,
    clips: 8,
    era1Weapons: [
      { name: 'Obsidian Glass Dagger', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Discreet'], equipped: true },
      { name: 'Blackjack / Sap', skill: 'light_weaponry', damageDie: '1d4', damageType: 'impact', range: 'Melee', traits: ['Non-Metallic', 'Discreet', 'Nonlethal'], equipped: true },
    ],
    era2Weapons: [
      { name: 'Snub-Nose Revolver', skill: 'light_weaponry', damageDie: '1d8', damageType: 'keen', range: '30/90 ft.', traits: ['Firearm', 'Discreet', 'Loaded [6]'], ammo: 6, maxAmmo: 6, equipped: true },
      { name: 'Obsidian Glass Dagger', skill: 'light_weaponry', damageDie: '1d4', damageType: 'keen', range: 'Melee', traits: ['Non-Metallic', 'Discreet'], equipped: true },
    ],
    armor: [
      { name: 'Dark Leather Coat', deflect: 1, traits: ['Non-Metallic', 'Stealth-Friendly'], equipped: true },
    ],
    era1Items: [
      { name: 'Lockpicks & Burglar’s Roll', quantity: 1, category: 'gear' },
      { name: '50 ft. Black Silk Rope & Crowbar', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 3, category: 'vial' },
    ],
    era2Items: [
      { name: 'Lockpicks & Forged Transit Papers', quantity: 1, category: 'gear' },
      { name: 'Disguise Hat & Concealed Flask', quantity: 1, category: 'gear' },
      { name: 'Common Metal Vials', quantity: 3, category: 'vial' },
    ],
  },
];
