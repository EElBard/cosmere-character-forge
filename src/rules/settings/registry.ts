import { MISTBORN_SETTING } from './mistborn';
import { STORMLIGHT_SETTING } from './stormlight';
import { CosmereSettingDefinition } from './types';

export const COSMERE_SETTINGS: CosmereSettingDefinition[] = [
  MISTBORN_SETTING,
  STORMLIGHT_SETTING,
];

export const SETTINGS_MAP: Record<string, CosmereSettingDefinition> = Object.fromEntries(
  COSMERE_SETTINGS.map((s) => [s.id, s])
);

export function getSetting(settingId: string): CosmereSettingDefinition {
  return SETTINGS_MAP[settingId] ?? MISTBORN_SETTING;
}
