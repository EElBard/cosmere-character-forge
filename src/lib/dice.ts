// ============================================================================
// Cosmere RPG Official Dice & Plot Die Engine
// Supports: d20 + Modifier, Stacking Advantage/Disadvantage, Plot Die
// (Blank / Opportunity / Complication +2 / Complication +4), Natural 20/1,
// Damage Dice + Critical Hit Maximization, and Agent Opportunist Rerolls!
// ============================================================================

export type PlotDieFace =
  | { raw: 1; type: 'complication'; bonus: 2; label: 'Complication (+2)' }
  | { raw: 2; type: 'complication'; bonus: 4; label: 'Complication (+4)' }
  | { raw: 3 | 4; type: 'blank'; bonus: 0; label: 'Blank' }
  | { raw: 5 | 6; type: 'opportunity'; bonus: 0; label: 'Opportunity (O)' };

export interface DamageRollResult {
  expression: string; // e.g. '1d8'
  rolls: number[];
  dieTotal: number;
  maxDieTotal: number; // Used if spending Opportunity for Critical Hit!
  modifier: number;
  hitTotal: number;
  critTotal: number;
  grazeTotal: number; // Damage die only (no modifier)
  damageType: string;
}

export interface RollResult {
  id: string;
  timestamp: string;
  label: string;
  subtitle?: string;
  mode: 'skill' | 'attack' | 'recovery' | 'custom';
  d20Rolls: number[];
  chosenD20: number;
  modifier: number;
  advantageNet: number; // +N = Advantage dice, -N = Disadvantage dice, 0 = normal
  plotDie?: PlotDieFace;
  plotDieRerolled?: boolean;
  total: number;
  opportunities: number;
  complications: number;
  isNat20: boolean;
  isNat1: boolean;
  damage?: DamageRollResult;
}

export function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export function rollPlotDie(): PlotDieFace {
  const raw = rollDie(6) as 1 | 2 | 3 | 4 | 5 | 6;
  if (raw === 1) return { raw: 1, type: 'complication', bonus: 2, label: 'Complication (+2)' };
  if (raw === 2) return { raw: 2, type: 'complication', bonus: 4, label: 'Complication (+4)' };
  if (raw === 3 || raw === 4) return { raw, type: 'blank', bonus: 0, label: 'Blank' };
  return { raw, type: 'opportunity', bonus: 0, label: 'Opportunity (O)' };
}

export function parseAndRollDice(
  expression: string,
  modifier: number,
  damageType: string
): DamageRollResult {
  const clean = expression.trim().toLowerCase();
  const match = clean.match(/^(\d+)d(\d+)$/);
  if (!match) {
    // Fixed flat damage (e.g. '1' for Unarmed at STR 0–2)
    const flat = parseInt(clean, 10) || 1;
    return {
      expression: clean,
      rolls: [flat],
      dieTotal: flat,
      maxDieTotal: flat,
      modifier,
      hitTotal: flat + modifier,
      critTotal: flat + modifier,
      grazeTotal: flat,
      damageType,
    };
  }
  const count = Math.max(1, parseInt(match[1], 10));
  const sides = Math.max(2, parseInt(match[2], 10));
  const rolls = Array.from({ length: count }, () => rollDie(sides));
  const dieTotal = rolls.reduce((a, b) => a + b, 0);
  const maxDieTotal = count * sides;
  return {
    expression: `${count}d${sides}`,
    rolls,
    dieTotal,
    maxDieTotal,
    modifier,
    hitTotal: dieTotal + modifier,
    critTotal: maxDieTotal + modifier,
    grazeTotal: dieTotal,
    damageType,
  };
}

export function rollCosmereTest(opts: {
  label: string;
  subtitle?: string;
  modifier: number;
  raiseStakes?: boolean;
  advantageNet?: number; // positive = advantages, negative = disadvantages
  damageDie?: string;
  damageType?: string;
  mode?: 'skill' | 'attack' | 'recovery';
}): RollResult {
  const adv = opts.advantageNet ?? 0;
  const numD20 = 1 + Math.abs(adv);
  const d20Rolls = Array.from({ length: numD20 }, () => rollDie(20));
  const chosenD20 =
    adv > 0
      ? Math.max(...d20Rolls)
      : adv < 0
      ? Math.min(...d20Rolls)
      : d20Rolls[0];

  const plotDie = opts.raiseStakes ? rollPlotDie() : undefined;
  const plotBonus = plotDie?.bonus ?? 0;
  const isNat20 = chosenD20 === 20;
  const isNat1 = chosenD20 === 1;

  const opportunities =
    (isNat20 ? 1 : 0) + (plotDie?.type === 'opportunity' ? 1 : 0);
  const complications =
    (isNat1 ? 1 : 0) + (plotDie?.type === 'complication' ? 1 : 0);

  const damage = opts.damageDie
    ? parseAndRollDice(opts.damageDie, opts.modifier, opts.damageType ?? 'impact')
    : undefined;

  return {
    id: `roll_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    label: opts.label,
    subtitle: opts.subtitle,
    mode: opts.mode ?? (damage ? 'attack' : 'skill'),
    d20Rolls,
    chosenD20,
    modifier: opts.modifier,
    advantageNet: adv,
    plotDie,
    plotDieRerolled: false,
    total: chosenD20 + opts.modifier + plotBonus,
    opportunities,
    complications,
    isNat20,
    isNat1,
    damage,
  };
}

export function rerollPlotDieOnResult(result: RollResult): RollResult {
  const newPlot = rollPlotDie();
  const opportunities =
    (result.isNat20 ? 1 : 0) + (newPlot.type === 'opportunity' ? 1 : 0);
  const complications =
    (result.isNat1 ? 1 : 0) + (newPlot.type === 'complication' ? 1 : 0);
  return {
    ...result,
    plotDie: newPlot,
    plotDieRerolled: true,
    total: result.chosenD20 + result.modifier + newPlot.bonus,
    opportunities,
    complications,
  };
}

export function rollRecoveryDie(dieExpression: string, willpower: number): RollResult {
  const dmg = parseAndRollDice(dieExpression, willpower, 'recovery');
  return {
    id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    label: `Recovery Die (${dieExpression} + WIL)`,
    subtitle: 'Split recovered points between Health and Focus',
    mode: 'recovery',
    d20Rolls: dmg.rolls,
    chosenD20: dmg.dieTotal,
    modifier: willpower,
    advantageNet: 0,
    total: dmg.hitTotal,
    opportunities: 0,
    complications: 0,
    isNat20: false,
    isNat1: false,
  };
}
