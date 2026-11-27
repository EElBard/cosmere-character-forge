'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import {
  computeDerivedStats,
  getLevelBudgets,
  getStartingPathGrantedSkills,
} from '@/rules/core/rules';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import {
  MISTBORN_ANCESTRIES,
  MISTBORN_HEROIC_PATHS,
  MISTBORN_METALBORN_PATHS,
} from '@/rules/settings/mistborn';

export function LiveSummaryPanel({
  character,
  onJumpToStep,
}: {
  character: Character;
  onJumpToStep: (stepIndex: number) => void;
}) {
  const stats = computeDerivedStats(character);
  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    stats.effectiveAttributes.intellect
  );

  const attrSpent = Object.values(character.attributes).reduce((a, b) => a + b, 0);
  const attrLeft = budgets.attributePointsTotal - attrSpent;

  const granted = getStartingPathGrantedSkills(character.startingPathId);
  const chosenSkillsSpent = Object.entries(character.skills).reduce((sum, [sk, rank]) => {
    const base = granted[sk] ?? 0;
    return sum + Math.max(0, rank - base);
  }, 0);
  const skillsLeft = budgets.totalChosenSkillRanks - chosenSkillsSpent;

  const autoAnc =
    character.ancestryId === 'kandra'
      ? ['natural_form', 'kandra_disguise']
      : character.ancestryId === 'koloss_blooded'
      ? ['koloss_stamina']
      : [];
  const totalTalentBudget = budgets.regularTalentsTotal + budgets.ancestryBonusTalentsTotal;
  const pickedTalents = character.talents.filter((t) => !autoAnc.includes(t)).length;
  const talentsLeft = totalTalentBudget - pickedTalents;

  const ancestryName =
    MISTBORN_ANCESTRIES.find((a) => a.id === character.ancestryId)?.name ?? 'Human';
  const startPathName =
    MISTBORN_HEROIC_PATHS.find((p) => p.id === character.startingPathId)?.name ??
    MISTBORN_METALBORN_PATHS.find((p) => p.id === character.startingPathId)?.name ??
    character.startingPathId;

  const checks = [
    {
      label: 'Attributes',
      done: attrLeft === 0,
      text: attrLeft === 0 ? 'All spent' : `${attrLeft} pts left`,
      step: 3,
    },
    {
      label: 'Skill Ranks',
      done: skillsLeft === 0,
      text: skillsLeft === 0 ? 'All spent' : `${skillsLeft} ranks left`,
      step: 4,
    },
    {
      label: 'Talents',
      done: talentsLeft === 0,
      text: talentsLeft === 0 ? 'All picked' : `${talentsLeft} left`,
      step: 5,
    },
    {
      label: 'Cultures',
      done: character.culturalExpertises.length > 0,
      text: `${character.culturalExpertises.length}/2 picked`,
      step: 1,
    },
    {
      label: 'Equipment',
      done: character.weapons.length > 0 || character.items.length > 0,
      text: character.startingKitId ? 'Kit equipped' : 'Pick a kit',
      step: 6,
    },
  ];

  return (
    <aside className="panel stack-md">
      <div className="stack-xs">
        <div className="flex-between">
          <span className="tag tag-brass">
            Lv {character.level} • Tier {stats.tier}
          </span>
          <span className="text-xs text-muted">
            {character.era === 'era1' ? 'Era 1' : character.era === 'era2' ? 'Era 2' : 'All Eras'}
          </span>
        </div>
        <h3 style={{ fontSize: '1.12rem' }}>{character.name || 'Unnamed Scadrian'}</h3>
        <div className="text-xs text-secondary">
          {ancestryName} • {startPathName}
        </div>
      </div>

      {/* Live Vitals */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.45rem',
        }}
      >
        <div className="stat-tile">
          <div className="stat-tile-label">Health</div>
          <div className="stat-tile-val" style={{ fontSize: '1.15rem' }}>
            {stats.maxHealth}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-label">Focus</div>
          <div className="stat-tile-val" style={{ fontSize: '1.15rem' }}>
            {stats.maxFocus}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-label">Invest.</div>
          <div className="stat-tile-val text-brass" style={{ fontSize: '1.15rem' }}>
            {stats.hasInvestiture ? stats.maxInvestiture : '—'}
          </div>
        </div>
      </div>

      {/* 3 Defenses */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.45rem',
        }}
      >
        <div className="stat-tile">
          <div className="stat-tile-label" style={{ color: 'var(--realm-physical)' }}>
            Phys Def
          </div>
          <div className="stat-tile-val" style={{ fontSize: '1.05rem' }}>
            {stats.physicalDefense}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-label" style={{ color: 'var(--realm-cognitive)' }}>
            Cog Def
          </div>
          <div className="stat-tile-val" style={{ fontSize: '1.05rem' }}>
            {stats.cognitiveDefense}
          </div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-label" style={{ color: 'var(--realm-spiritual)' }}>
            Spir Def
          </div>
          <div className="stat-tile-val" style={{ fontSize: '1.05rem' }}>
            {stats.spiritualDefense}
          </div>
        </div>
      </div>

      {/* Active Metals */}
      {(character.allomanticMetals.length > 0 || character.feruchemicalMetals.length > 0) && (
        <div className="panel-recessed stack-xs">
          <div className="text-xs text-brass" style={{ fontWeight: 700, textTransform: 'uppercase' }}>
            <Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} />
            Metallic Arts
          </div>
          {character.allomanticMetals.length > 0 && (
            <div className="text-xs text-secondary">
              <strong>Allomancy:</strong>{' '}
              {character.allomanticMetals.length > 3
                ? `All ${character.allomanticMetals.length} Era Metals (Mistborn)`
                : character.allomanticMetals
                    .map((m) => `${METALS_MAP[m]?.name} (${METALS_MAP[m]?.mistingName})`)
                    .join(', ')}
            </div>
          )}
          {character.feruchemicalMetals.length > 0 && (
            <div className="text-xs text-secondary">
              <strong>Feruchemy:</strong>{' '}
              {character.feruchemicalMetals.length > 3
                ? `All ${character.feruchemicalMetals.length} Metalminds (Feruchemist)`
                : character.feruchemicalMetals
                    .map((m) => `${METALS_MAP[m]?.name} (${METALS_MAP[m]?.ferringName})`)
                    .join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Build Progress Checklist */}
      <div className="stack-xs">
        <div className="text-xs text-muted" style={{ fontWeight: 700, textTransform: 'uppercase' }}>
          Build Checklist (Click to Jump)
        </div>
        {checks.map((c) => (
          <button
            key={c.label}
            type="button"
            className="btn btn-ghost btn-sm flex-between"
            style={{ width: '100%', padding: '0.35rem 0.55rem' }}
            onClick={() => onJumpToStep(c.step)}
          >
            <span className="flex-row" style={{ gap: '0.35rem' }}>
              {c.done ? (
                <CheckCircle2 size={14} style={{ color: 'var(--status-success)' }} />
              ) : (
                <AlertCircle size={14} style={{ color: 'var(--accent-brass)' }} />
              )}
              <span>{c.label}</span>
            </span>
            <span className="text-xs font-mono text-muted">{c.text}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
