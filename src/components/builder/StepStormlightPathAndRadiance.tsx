'use client';

import React from 'react';
import { BookOpen, Check, Flame, Shield, Sparkles, Swords } from 'lucide-react';
import type { Character, RadiantOrderId } from '@/rules/core/types';
import {
  computeDerivedStats,
  getStartingPathGrantedSkills,
  getStartingPathKeyTalent,
} from '@/rules/core/rules';
import {
  RADIANT_ORDERS_MAP,
  STORMLIGHT_HEROIC_PATHS,
  STORMLIGHT_RADIANT_ORDERS,
  SURGES_MAP,
} from '@/rules/settings/stormlight';

export function StepStormlightPathAndRadiance({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const selectHeroicPath = (pathId: string) => {
    const oldGranted = getStartingPathGrantedSkills(character.startingPathId);
    const newGranted = getStartingPathGrantedSkills(pathId);
    const nextSkills = { ...character.skills };
    for (const [sk, amt] of Object.entries(oldGranted)) {
      nextSkills[sk] = Math.max(0, (nextSkills[sk] ?? 0) - amt);
    }
    for (const [sk, amt] of Object.entries(newGranted)) {
      nextSkills[sk] = (nextSkills[sk] ?? 0) + amt;
    }

    const oldKey = getStartingPathKeyTalent(character.startingPathId);
    const newKey = getStartingPathKeyTalent(pathId);
    const nextTalents = character.talents.filter((t) => t !== oldKey);
    if (!nextTalents.includes(newKey)) {
      nextTalents.unshift(newKey);
    }

    onChange({
      ...character,
      startingPathId: pathId,
      skills: nextSkills,
      talents: nextTalents,
    });
  };

  const applyRadiantChoice = (
    orderId: RadiantOrderId | null,
    idealLevel: number,
    enlightened = Boolean(character.enlightenedSpren)
  ) => {
    // Strip previous order ideal talents cleanly
    const cleanedTalents = character.talents.filter(
      (t) =>
        !t.endsWith('_first_ideal') &&
        !t.endsWith('_second_ideal') &&
        !t.endsWith('_third_ideal') &&
        !t.endsWith('_fourth_ideal')
    );

    if (!orderId) {
      const nextChar: Character = {
        ...character,
        radiantOrderId: null,
        radiantIdeal: 0,
        sprenType: '',
        enlightenedSpren: false,
        unlockedSurges: [],
        talents: cleanedTalents,
        goals: character.goals.filter((g) => g.type !== 'radiant'),
      };
      onChange(nextChar);
      return;
    }

    const order = RADIANT_ORDERS_MAP[orderId];
    const nextTalents = [...cleanedTalents];
    if (idealLevel >= 1) nextTalents.push(`${orderId}_first_ideal`);
    if (idealLevel >= 2) nextTalents.push(`${orderId}_second_ideal`);
    if (idealLevel >= 3) nextTalents.push(`${orderId}_third_ideal`);
    if (idealLevel >= 4) nextTalents.push(`${orderId}_fourth_ideal`);

    const nextGoals = character.goals.filter((g) => g.type !== 'radiant');
    if (idealLevel === 0) {
      nextGoals.unshift({
        id: 'goal_first_ideal',
        title: `Speak the First Ideal (${order.name.replace(' (GM-Approved)', '')})`,
        description:
          'Life before Death, Strength before Weakness, Journey before Destination.',
        type: 'radiant',
        stepsTotal: 3,
        stepsCompleted: character.startingKitId === 'prisoner' ? 2 : 0,
        reward: `Bond a ${order.sprenType} & unlock ${order.surges.join(' / ')} Surges`,
        completed: false,
      });
    } else if (idealLevel === 1) {
      nextGoals.unshift({
        id: 'goal_second_ideal',
        title: `Swear the Second Ideal (${order.name.replace(' (GM-Approved)', '')})`,
        description: order.secondIdealPrompt,
        type: 'radiant',
        stepsTotal: 3,
        stepsCompleted: 0,
        reward: `Unlock ${order.name.replace(' (GM-Approved)', '')} 2nd Ideal Order Power`,
        completed: false,
      });
    } else if (idealLevel === 2) {
      nextGoals.unshift({
        id: 'goal_third_ideal',
        title: `Swear the Third Ideal (${order.name.replace(' (GM-Approved)', '')})`,
        description: order.thirdIdealPrompt,
        type: 'radiant',
        stepsTotal: 3,
        stepsCompleted: 0,
        reward: 'Summon Living Radiant Shardblade (2d8 spirit)!',
        completed: false,
      });
    } else if (idealLevel === 3) {
      nextGoals.unshift({
        id: 'goal_fourth_ideal',
        title: `Swear the Fourth Ideal (${order.name.replace(' (GM-Approved)', '')})`,
        description: order.fourthIdealPrompt,
        type: 'radiant',
        stepsTotal: 3,
        stepsCompleted: 0,
        reward: 'Summon Living Radiant Shardplate (Deflect 5, +2 STR/SPD)!',
        completed: false,
      });
    }

    const nextShardblade =
      idealLevel >= 3
        ? character.shardblade?.owned
          ? character.shardblade
          : {
              owned: true,
              type: 'radiant' as const,
              name: character.sprenName || `${order.sprenType} Blade`,
              form: 'Longsword',
              summoned: false,
            }
        : character.shardblade?.type === 'deadeye'
        ? character.shardblade
        : undefined;

    const nextShardplate =
      idealLevel >= 4
        ? character.shardplate?.owned
          ? character.shardplate
          : {
              owned: true,
              type: 'radiant' as const,
              equipped: false,
              charges: 4,
              maxCharges: 4,
            }
        : character.shardplate?.type === 'deadeye'
        ? character.shardplate
        : undefined;

    const draft: Character = {
      ...character,
      radiantOrderId: orderId,
      radiantIdeal: idealLevel,
      sprenType: order.sprenType,
      enlightenedSpren: order.supportsEnlightened ? enlightened : false,
      unlockedSurges: [...order.surges],
      talents: Array.from(new Set(nextTalents)),
      goals: nextGoals,
      shardblade: nextShardblade,
      shardplate: nextShardplate,
    };

    const derived = computeDerivedStats(draft);
    onChange({
      ...draft,
      live: {
        ...draft.live,
        currentInvestiture: derived.maxInvestiture,
      },
    });
  };

  const selectedOrder = character.radiantOrderId
    ? RADIANT_ORDERS_MAP[character.radiantOrderId]
    : null;
  const currentIdeal = character.radiantIdeal ?? 0;

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Heroic Path (Your Training) + Radiant Order (Your Spren Bond &amp; Surges)</strong>
          <p className="text-sm text-secondary">
            Every Stormlight hero starts with one of the <strong>6 Heroic Paths</strong> (like
            Kaladin starting as Soldier &amp; Surgeon before swearing Windrunner oaths). You can
            stay a non-Radiant hero (Artifabrian, Shardbearer, Tactician) OR choose a{' '}
            <strong>Radiant Order</strong> below — officially unlocked at Level 2+ (or planned from
            Level 1 with a spren bond!).
          </p>
        </div>
      </div>

      {/* 1. HEROIC PATHS (6 PATHS / 18 ROSHAR SPECIALTIES) */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.12rem' }}>1. Choose Your Starting Heroic Path</h2>
          <span className="tag tag-brass">6 Paths • 18 Roshar Specialties</span>
        </div>

        <div className="grid-2">
          {STORMLIGHT_HEROIC_PATHS.map((p) => {
            const selected = character.startingPathId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                id={`sl-path-${p.id}`}
                className="selectable-card stack-xs"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => selectHeroicPath(p.id)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '1.02rem' }}>{p.name}</strong>
                  <span className="tag tag-brass">
                    +1 {p.startingSkill.replace('_', ' ')} • {p.keyTalent.name}
                  </span>
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                  {p.tagline}
                </span>
                <p className="text-xs text-secondary">{p.description}</p>
                <div className="flex-row" style={{ gap: '0.3rem', marginTop: '0.15rem' }}>
                  {p.specialties.map((sp) => (
                    <span key={sp.id} className="tag" style={{ fontSize: '0.68rem' }}>
                      {sp.name}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-muted">
                  Inspirations: {p.bookInspirations}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. KNIGHTS RADIANT ORDER & IDEALS */}
      <section className="panel stack-md" style={{ borderColor: 'var(--border-accent)' }}>
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.12rem' }}>
              <Sparkles size={16} className="text-brass" style={{ display: 'inline', marginRight: 6 }} />
              2. Knights Radiant Path &amp; Surgebinding (Optional)
            </h2>
            <p className="text-xs text-secondary">
              Stay pure Heroic (Adolin / Navani / Mraize) or bond a spren to access 2 of Roshar’s
              10 Surges, Breathe Stormlight, and swear the Ideals!
            </p>
          </div>
          {character.radiantOrderId && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => applyRadiantChoice(null, 0)}
            >
              Clear Radiant Order (Pure Heroic)
            </button>
          )}
        </div>

        <div className="grid-2">
          {STORMLIGHT_RADIANT_ORDERS.map((order) => {
            const sel = character.radiantOrderId === order.id;
            const s1 = SURGES_MAP[order.surges[0]];
            const s2 = SURGES_MAP[order.surges[1]];
            return (
              <button
                key={order.id}
                type="button"
                id={`radiant-${order.id}`}
                className="selectable-card stack-xs"
                data-selected={sel ? 'true' : 'false'}
                onClick={() =>
                  applyRadiantChoice(
                    order.id,
                    character.radiantOrderId === order.id
                      ? currentIdeal
                      : character.level >= 11
                      ? 4
                      : character.level >= 7
                      ? 3
                      : character.level >= 3
                      ? 2
                      : character.level >= 2
                      ? 1
                      : 0
                  )
                }
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '0.98rem' }}>
                    {sel && <Check size={13} style={{ display: 'inline', marginRight: 4 }} />}
                    {order.name}
                  </strong>
                  <span className="tag">{order.sprenType}</span>
                </div>
                <div className="flex-row" style={{ gap: '0.3rem' }}>
                  <span className="tag tag-brass">
                    {s1.name} ({s1.attributeShort})
                  </span>
                  <span className="tag tag-brass">
                    {s2.name} ({s2.attributeShort})
                  </span>
                </div>
                <p className="text-xs text-secondary">{order.tagline}</p>
                <span className="text-xs text-muted">
                  <em>&ldquo;{order.philosophy}&rdquo;</em> • {order.bookInspirations}
                </span>
              </button>
            );
          })}
        </div>

        {/* SELECTED ORDER IDEAL LEVEL & SPREN CUSTOMIZATION */}
        {selectedOrder && (
          <div className="panel-recessed stack-md" style={{ borderColor: 'var(--border-accent)' }}>
            <div className="flex-between">
              <div>
                <strong className="text-sm text-brass">
                  Sworn Ideal Level — {selectedOrder.name.replace(' (GM-Approved)', '')}
                </strong>
                <p className="text-xs text-secondary">
                  Choose where you stand on the Immortal Words (Level 1 heroes typically start at
                  Ideal 0 pursuing the First Ideal, or Ideal 1+ for higher-level or fast-track games).
                </p>
              </div>
              <span className="tag tag-brass font-mono">
                {currentIdeal === 0 ? 'Aspiring (0)' : `Ideal ${currentIdeal}`}
              </span>
            </div>

            <div className="flex-row" style={{ gap: '0.4rem' }}>
              {[
                { lv: 0, label: '0 — Aspiring (Lv 1)' },
                { lv: 1, label: '1st Ideal (Stormlight)' },
                { lv: 2, label: '2nd Ideal (Order Power)' },
                { lv: 3, label: '3rd Ideal (Shardblade!)' },
                { lv: 4, label: '4th Ideal (Shardplate!)' },
                { lv: 5, label: '5th Ideal (Master)' },
              ].map((opt) => (
                <button
                  key={opt.lv}
                  type="button"
                  className={`btn btn-sm ${currentIdeal === opt.lv ? 'btn-primary' : ''}`}
                  onClick={() => applyRadiantChoice(selectedOrder.id, opt.lv)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid-2">
              <div>
                <label className="field-label" htmlFor="spren-name">
                  Bonded {selectedOrder.sprenType} Name (Optional)
                </label>
                <input
                  id="spren-name"
                  type="text"
                  className="input"
                  placeholder="e.g., Syl, Pattern, Wyndle, Ivory, Timbre, Glys..."
                  value={character.sprenName ?? ''}
                  onChange={(e) => onChange({ ...character, sprenName: e.target.value })}
                />
              </div>

              <div className="stack-xs" style={{ justifyContent: 'center' }}>
                <div className="flex-row" style={{ gap: '0.4rem' }}>
                  {currentIdeal >= 1 && (
                    <span className="tag tag-success">
                      <Flame size={11} /> Breathe Stormlight &amp; Surges
                    </span>
                  )}
                  {currentIdeal >= 3 && (
                    <span className="tag tag-brass">
                      <Swords size={11} /> Radiant Shardblade
                    </span>
                  )}
                  {currentIdeal >= 4 && (
                    <span className="tag tag-brass">
                      <Shield size={11} /> Radiant Shardplate
                    </span>
                  )}
                </div>

                {selectedOrder.supportsEnlightened && (
                  <label
                    className="flex-row text-xs"
                    style={{ cursor: 'pointer', paddingTop: '0.25rem' }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(character.enlightenedSpren)}
                      onChange={(e) =>
                        applyRadiantChoice(selectedOrder.id, currentIdeal, e.target.checked)
                      }
                    />
                    <span>
                      <strong>Enlightened Mistspren (Sja-anat)</strong> — unlocks Enlightened Future Sight!
                    </span>
                  </label>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
