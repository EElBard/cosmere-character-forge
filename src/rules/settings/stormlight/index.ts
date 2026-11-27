import { CosmereSettingDefinition } from '../types';

// Extensible plug-in stub for The Stormlight Archive (Roshar).
// Adding Roshar ancestries, cultures, 10 Radiant Orders, and Surges later
// requires zero changes to the core sheet, dice roller, storage, or builder shell!
export const STORMLIGHT_SETTING: CosmereSettingDefinition = {
  id: 'stormlight',
  name: 'Stormlight Archive',
  worldName: 'Roshar',
  status: 'coming_soon',
  tagline: 'Swear the Immortal Words across the Shattered Plains & Urithiru.',
  description:
    'Planned expansion plugging into the exact same Cosmere RPG engine: Human & Singer ancestries, 10 Knights Radiant Orders, Surgebinding, Spren bonds, Fabrials, and Shardplate.',
  currencyPrimary: 'Marks',
  currencySecondary: 'Chips',
  investedSystemName: 'Surgebinding',
  eras: [],
  ancestries: [],
  cultures: [],
  heroicPaths: [],
  startingKits: [],
  quickArchetypes: [],
};
