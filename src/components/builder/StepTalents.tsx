'use client';

import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Lock, Sparkles } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import {
  computeDerivedStats,
  getLevelBudgets,
  getStartingPathKeyTalent,
} from '@/rules/core/rules';
import {
  ALL_MISTBORN_TALENTS,
  checkTalentEligibility,
  MISTBORN_HEROIC_PATHS,
  MISTBORN_METALBORN_PATHS,
  TALENTS_MAP,
} from '@/rules/settings/mistborn';
import type { TalentDefinition } from '@/rules/settings/types';

export function StepTalents({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [tab, setTab] = useState<'recommended' | 'heroic' | 'metalborn' | 'metals' | 'ancestry'>(
    'recommended'
  );
  const [search, setSearch] = useState('');

  const stats = computeDerivedStats(character);
  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    stats.effectiveAttributes.intellect
  );

  // Automatic mandatory ancestry talents don't count against pick budget
  const autoAncestryTalents = useMemo(() => {
    if (character.ancestryId === 'kandra') return ['natural_form', 'kandra_disguise'];
    if (character.ancestryId === 'koloss_blooded') return ['koloss_stamina'];
    return [];
  }, [character.ancestryId]);

  const startingKey = getStartingPathKeyTalent(character.startingPathId);
  const totalPickBudget = budgets.regularTalentsTotal + budgets.ancestryBonusTalentsTotal;
  const pickedCount = character.talents.filter((t) => !autoAncestryTalents.includes(t)).length;
  const remainingTalents = totalPickBudget - pickedCount;

  const toggleTalent = (t: TalentDefinition) => {
    if (t.id === startingKey || autoAncestryTalents.includes(t.id)) return;
    const has = character.talents.includes(t.id);
    if (has) {
      const nextTalents = character.talents.filter((id) => id !== t.id);
      onChange({ ...character, talents: nextTalents });
      return;
    }

    const check = checkTalentEligibility(t, character);
    if (!check.eligible || remainingTalents <= 0) return;

    // If multiclassing into a Metalborn key talent later (Lv 2+), wire up the Metalborn path & skill!
    let nextChar: Character = {
      ...character,
      talents: [...character.talents, t.id],
    };

    if (t.id === 'misting_snap' && !character.metalbornPathId) {
      nextChar = {
        ...nextChar,
        metalbornPathId: 'misting',
        allomanticMetals: character.allomanticMetals.length ? character.allomanticMetals : ['steel'],
        skills: { ...nextChar.skills, allomancy: Math.max(1, nextChar.skills.allomancy ?? 0) },
      };
    } else if (t.id === 'ferring_heritage' && !character.metalbornPathId) {
      nextChar = {
        ...nextChar,
        metalbornPathId: 'ferring',
        feruchemicalMetals: character.feruchemicalMetals.length ? character.feruchemicalMetals : ['iron'],
        skills: { ...nextChar.skills, feruchemy: Math.max(1, nextChar.skills.feruchemy ?? 0) },
      };
    } else if (t.id === 'twinborn_heritage' && !character.metalbornPathId) {
      nextChar = {
        ...nextChar,
        metalbornPathId: 'twinborn',
        allomanticMetals: character.allomanticMetals.length ? character.allomanticMetals : ['steel'],
        feruchemicalMetals: character.feruchemicalMetals.length ? character.feruchemicalMetals : ['iron'],
        skills: {
          ...nextChar.skills,
          allomancy: Math.max(1, nextChar.skills.allomancy ?? 0),
          feruchemy: Math.max(1, nextChar.skills.feruchemy ?? 0),
        },
      };
    }

    const nextDerived = computeDerivedStats(nextChar);
    onChange({
      ...nextChar,
      live: {
        ...nextChar.live,
        currentHealth: nextDerived.maxHealth,
        currentFocus: nextDerived.maxFocus,
        currentInvestiture: nextDerived.maxInvestiture,
      },
    });
  };

  const filteredTalents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_MISTBORN_TALENTS.filter((t) => {
      if (q) {
        const match =
          t.name.toLowerCase().includes(q) ||
          t.treeName.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.rules.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (tab === 'heroic') return t.category === 'heroic';
      if (tab === 'metalborn') return t.category === 'metalborn';
      if (tab === 'metals') {
        if (t.category !== 'allomancy' && t.category !== 'feruchemy') return false;
        const metalId = t.treeId.replace('metal_', '').replace('_allomancy', '').replace('_feruchemy', '');
        return (
          character.allomanticMetals.includes(metalId as never) ||
          character.feruchemicalMetals.includes(metalId as never)
        );
      }
      if (tab === 'ancestry') return t.category === 'ancestry';

      // 'recommended' tab: shows eligible talents + key talents of all Heroic paths + user's metal trees
      const isOwned = character.talents.includes(t.id);
      const elig = checkTalentEligibility(t, character).eligible;
      return isOwned || elig;
    });
  }, [tab, search, character]);

  const unlockedPathsSummary = useMemo(() => {
    const names: string[] = [];
    MISTBORN_HEROIC_PATHS.forEach((p) => {
      if (character.talents.includes(p.keyTalentId)) names.push(p.name);
    });
    MISTBORN_METALBORN_PATHS.forEach((p) => {
      if (character.talents.includes(p.keyTalentId)) names.push(p.name);
    });
    return names;
  }, [character.talents]);

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Build Any Hybrid Character You Imagine!</strong>
          <p className="text-sm text-secondary">
            Every character gets their Starting Path’s <strong>Key Talent</strong> at Level 1 plus{' '}
            <strong>1 Talent every level</strong> — and Ancestry Bonus Talents at Levels{' '}
            <strong>1 (Humans), 6, 11, and 16</strong>. Want a Coinshot who is ALSO a Gunslinger
            and an Investigator? Just pick the Key Talents of Warrior (<em>Vigilant Stance</em>) or
            Agent (<em>Opportunist</em>) right here — zero multiclass penalty!
          </p>
        </div>
      </div>

      {/* Budget & Current Talents Panel */}
      <div className="panel stack-sm">
        <div className="flex-between">
          <div>
            <div className="text-xs text-muted" style={{ textTransform: 'uppercase', fontWeight: 700 }}>
              Talent Picks Remaining
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color:
                  remainingTalents === 0
                    ? 'var(--status-success)'
                    : remainingTalents < 0
                    ? 'var(--status-danger)'
                    : 'var(--accent-brass-bright)',
              }}
            >
              {remainingTalents}{' '}
              <span className="text-sm text-muted">
                / {totalPickBudget} ({budgets.regularTalentsTotal} Path +{' '}
                {budgets.ancestryBonusTalentsTotal} Ancestry Bonus)
              </span>
            </div>
          </div>

          <div className="flex-row">
            {unlockedPathsSummary.map((p) => (
              <span key={p} className="tag tag-brass">
                <Sparkles size={11} /> {p}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-row" style={{ gap: '0.35rem' }}>
          {character.talents.map((tid) => {
            const def = TALENTS_MAP[tid];
            if (!def) return null;
            const locked = tid === startingKey || autoAncestryTalents.includes(tid);
            return (
              <button
                key={tid}
                type="button"
                className="tag tag-brass"
                style={{ cursor: locked ? 'default' : 'pointer' }}
                onClick={() => !locked && toggleTalent(def)}
                title={locked ? 'Automatic starting talent' : 'Click to remove talent'}
              >
                <Check size={11} /> {def.name} {!locked && '×'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs + Search */}
      <div className="flex-between">
        <div className="flex-row" style={{ gap: '0.35rem' }}>
          {(
            [
              { id: 'recommended', label: 'Available Now' },
              { id: 'heroic', label: 'Heroic Paths (6)' },
              { id: 'metalborn', label: 'Metalborn Paths' },
              { id: 'metals', label: 'My Metal Trees' },
              { id: 'ancestry', label: 'Ancestry Trees' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn btn-sm ${tab === item.id ? 'btn-primary' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="input"
          style={{ maxWidth: 260, minHeight: 34 }}
          placeholder="Search talents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Talent Cards Grid */}
      <div className="grid-2">
        {filteredTalents.map((t) => {
          const owned = character.talents.includes(t.id);
          const lockedStart = t.id === startingKey || autoAncestryTalents.includes(t.id);
          const check = checkTalentEligibility(t, character);
          const disabled = !owned && (!check.eligible || remainingTalents <= 0);

          return (
            <button
              key={t.id}
              type="button"
              id={`talent-${t.id}`}
              className="selectable-card stack-xs"
              data-selected={owned ? 'true' : 'false'}
              style={{ opacity: !owned && !check.eligible ? 0.58 : 1 }}
              disabled={lockedStart || disabled}
              onClick={() => toggleTalent(t)}
            >
              <div className="flex-between" style={{ width: '100%' }}>
                <strong style={{ fontSize: '0.96rem' }}>
                  {owned && <Check size={14} style={{ display: 'inline', marginRight: 5 }} />}
                  {!owned && !check.eligible && (
                    <Lock size={13} style={{ display: 'inline', marginRight: 5 }} />
                  )}
                  {t.name}
                </strong>
                <div className="flex-row" style={{ gap: '0.25rem' }}>
                  <span className="tag">{t.treeName}</span>
                  <span className="tag tag-brass">
                    {t.actionCost === 'passive'
                      ? 'Passive'
                      : t.actionCost === 'free'
                      ? '▷ Free'
                      : t.actionCost === 'reaction'
                      ? '⚡ Reaction'
                      : t.actionCost === 'special'
                      ? 'Special'
                      : `${'▶'.repeat(Number(t.actionCost) || 1)}`}
                  </span>
                </div>
              </div>

              <p className="text-xs text-brass" style={{ fontWeight: 600 }}>
                {t.summary}
              </p>
              <p className="text-xs text-secondary">{t.rules}</p>

              {!owned && !check.eligible && check.reasons.length > 0 && (
                <div className="text-xs" style={{ color: 'var(--status-warning)', fontWeight: 600 }}>
                  Locked: {check.reasons.join(' • ')}
                </div>
              )}
              {lockedStart && (
                <div className="text-xs text-muted">Granted automatically by Starting Path / Ancestry</div>
              )}
            </button>
          );
        })}
        {filteredTalents.length === 0 && (
          <div className="panel-recessed text-sm text-muted">
            No talents match this filter. Try switching to “Heroic Paths (6)” or “Available Now”.
          </div>
        )}
      </div>
    </div>
  );
}
