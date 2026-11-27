'use client';

import React, { useState } from 'react';
import { BookOpen, Plus, Shield, Sparkles, UserCheck } from 'lucide-react';
import type { Character, KandraBlessingId } from '@/rules/core/types';
import { KANDRA_BLESSINGS } from '@/rules/core/rules';
import { MISTBORN_ANCESTRIES, MISTBORN_CULTURES } from '@/rules/settings/mistborn';

export function StepOrigins({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [showAllEras, setShowAllEras] = useState(character.era === 'custom');
  const [customCulture, setCustomCulture] = useState('');

  const selectAncestry = (ancestryId: string) => {
    const nextTalents = character.talents.filter(
      (t) => t !== 'natural_form' && t !== 'kandra_disguise' && t !== 'koloss_stamina'
    );
    if (ancestryId === 'kandra') {
      nextTalents.push('natural_form', 'kandra_disguise');
    } else if (ancestryId === 'koloss_blooded') {
      nextTalents.push('koloss_stamina');
    }

    // Kandra cannot have Metalborn paths; switch to Agent if they had one
    let nextStartPath = character.startingPathId;
    let nextMetalborn = character.metalbornPathId;
    let nextAllo = character.allomanticMetals;
    let nextFeru = character.feruchemicalMetals;
    const nextAttrs = { ...character.attributes };

    if (ancestryId === 'kandra') {
      if (nextMetalborn) {
        nextMetalborn = null;
        nextStartPath = 'agent';
        nextAllo = [];
        nextFeru = [];
      }
      // Trim attributes cleanly to 6 points focused on INT/WIL/PRE if coming from 12
      const total = Object.values(nextAttrs).reduce((a, b) => a + b, 0);
      if (total > 6) {
        nextAttrs.strength = 0;
        nextAttrs.speed = 0;
        nextAttrs.awareness = 0;
        nextAttrs.intellect = 2;
        nextAttrs.willpower = 2;
        nextAttrs.presence = 2;
      }
    } else if (character.ancestryId === 'kandra') {
      // Switching away from Kandra back to 12-point ancestry
      nextAttrs.strength = 2;
      nextAttrs.speed = 2;
      nextAttrs.intellect = 2;
      nextAttrs.willpower = 2;
      nextAttrs.awareness = 2;
      nextAttrs.presence = 2;
    }

    onChange({
      ...character,
      ancestryId,
      kandraBlessing:
        ancestryId === 'kandra' ? character.kandraBlessing || 'awareness' : undefined,
      kandraDisguise:
        ancestryId === 'kandra'
          ? character.kandraDisguise || {
              active: true,
              bodyName: 'Commoner Disguise',
              bodyStrength: 0,
              bodySpeed: 1,
              bodyAwareness: 1,
            }
          : undefined,
      startingPathId: nextStartPath,
      metalbornPathId: nextMetalborn,
      allomanticMetals: nextAllo,
      feruchemicalMetals: nextFeru,
      attributes: nextAttrs,
      talents: Array.from(new Set(nextTalents)),
    });
  };

  const toggleCulture = (cultureName: string) => {
    const exists = character.culturalExpertises.includes(cultureName);
    if (exists) {
      onChange({
        ...character,
        culturalExpertises: character.culturalExpertises.filter((c) => c !== cultureName),
      });
    } else if (character.culturalExpertises.length < 2) {
      onChange({
        ...character,
        culturalExpertises: [...character.culturalExpertises, cultureName],
      });
    }
  };

  const addCustomCulture = () => {
    const trimmed = customCulture.trim();
    if (!trimmed || character.culturalExpertises.includes(trimmed)) return;
    if (character.culturalExpertises.length >= 2) return;
    onChange({
      ...character,
      culturalExpertises: [...character.culturalExpertises, trimmed],
    });
    setCustomCulture('');
  };

  const visibleCultures = MISTBORN_CULTURES.filter(
    (c) => showAllEras || character.era === 'custom' || c.eras.includes(character.era)
  );

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Ancestry = Your Species • Cultures = Where You Grew Up</strong>
          <p className="text-sm text-secondary">
            In the Cosmere RPG, your Ancestry gives special innate traits (Humans gain extra Heroic
            Talents; Kandra shapeshift with Blessings; Koloss-Blooded have towering Strength). Your{' '}
            <strong>2 Cultural Expertises</strong> tell the table what languages you speak and which
            communities you know like the back of your hand.
          </p>
        </div>
      </div>

      {/* Ancestry Cards */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '1.1rem' }}>1. Choose Your Ancestry</h2>
        <div className="grid-3">
          {MISTBORN_ANCESTRIES.map((anc) => {
            const selected = character.ancestryId === anc.id;
            const nonCanonForEra =
              character.era !== 'custom' && !anc.canonEras.includes(character.era);
            return (
              <button
                key={anc.id}
                type="button"
                id={`ancestry-${anc.id}`}
                className="selectable-card stack-xs"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => selectAncestry(anc.id)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '1.02rem' }}>{anc.name}</strong>
                  {nonCanonForEra && <span className="tag">Era 2 Canon</span>}
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                  {anc.tagline}
                </span>
                <p className="text-xs text-secondary">{anc.description}</p>
                <div
                  className="panel-recessed text-xs"
                  style={{ marginTop: 'auto', padding: '0.55rem 0.65rem' }}
                >
                  <strong className="text-brass">Rules:</strong> {anc.beginnerNote}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Kandra Blessing & Disguise Section */}
      {character.ancestryId === 'kandra' && (
        <section className="panel stack-md" style={{ borderColor: 'var(--border-accent)' }}>
          <div className="flex-between">
            <div className="flex-row">
              <Sparkles size={18} className="text-brass" />
              <h2 style={{ fontSize: '1.08rem' }}>Kandra Blessing (Your Two Hemalurgic Spikes)</h2>
            </div>
            <span className="tag tag-brass">Choose 1 Blessing</span>
          </div>
          <p className="text-sm text-secondary">
            Every sapient Kandra carries a Blessing that grants permanent attribute or physical
            prowess across every body you wear.
          </p>
          <div className="grid-2">
            {(Object.keys(KANDRA_BLESSINGS) as KandraBlessingId[]).map((bId) => {
              const b = KANDRA_BLESSINGS[bId];
              const isSelected = character.kandraBlessing === bId;
              return (
                <button
                  key={bId}
                  type="button"
                  id={`blessing-${bId}`}
                  className="selectable-card stack-xs"
                  data-selected={isSelected ? 'true' : 'false'}
                  onClick={() => onChange({ ...character, kandraBlessing: bId })}
                >
                  <strong>{b.name}</strong>
                  <span className="text-xs text-brass" style={{ fontWeight: 700 }}>
                    {b.shortBenefit}
                  </span>
                  <span className="text-xs text-secondary">{b.description}</span>
                </button>
              );
            })}
          </div>

          <hr className="divider" />

          <div className="stack-xs">
            <div className="flex-row">
              <Shield size={16} className="text-brass" />
              <strong className="text-sm">Starting Disguise Body (True Body / Human Form)</strong>
            </div>
            <p className="text-xs text-secondary">
              While disguised, your body’s Strength, Speed, and Awareness replace your base stats
              (typical Commoner: STR 0, SPD 1, AWA 1), while your Intellect, Willpower, Presence,
              and Blessing remain intact!
            </p>
            <div className="grid-2" style={{ marginTop: '0.35rem' }}>
              <div>
                <label className="field-label" htmlFor="kandra-body-name">
                  Disguise Identity Name
                </label>
                <input
                  id="kandra-body-name"
                  className="input"
                  value={character.kandraDisguise?.bodyName ?? 'Commoner Disguise'}
                  onChange={(e) =>
                    onChange({
                      ...character,
                      kandraDisguise: {
                        active: character.kandraDisguise?.active ?? true,
                        bodyName: e.target.value,
                        bodyStrength: character.kandraDisguise?.bodyStrength ?? 0,
                        bodySpeed: character.kandraDisguise?.bodySpeed ?? 1,
                        bodyAwareness: character.kandraDisguise?.bodyAwareness ?? 1,
                      },
                    })
                  }
                />
              </div>
              <div className="flex-row" style={{ alignItems: 'flex-end' }}>
                {(['bodyStrength', 'bodySpeed', 'bodyAwareness'] as const).map((field) => {
                  const label =
                    field === 'bodyStrength'
                      ? 'Body STR'
                      : field === 'bodySpeed'
                      ? 'Body SPD'
                      : 'Body AWA';
                  const val = character.kandraDisguise?.[field] ?? (field === 'bodyStrength' ? 0 : 1);
                  return (
                    <div key={field} style={{ flex: 1 }}>
                      <label className="field-label">{label}</label>
                      <input
                        type="number"
                        min={0}
                        max={4}
                        className="input font-mono"
                        value={val}
                        onChange={(e) =>
                          onChange({
                            ...character,
                            kandraDisguise: {
                              active: character.kandraDisguise?.active ?? true,
                              bodyName: character.kandraDisguise?.bodyName ?? 'Commoner Disguise',
                              bodyStrength: character.kandraDisguise?.bodyStrength ?? 0,
                              bodySpeed: character.kandraDisguise?.bodySpeed ?? 1,
                              bodyAwareness: character.kandraDisguise?.bodyAwareness ?? 1,
                              [field]: Math.max(0, Math.min(5, Number(e.target.value) || 0)),
                            },
                          })
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cultural Expertises (Pick up to 2) */}
      <section className="stack-sm">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>
              2. Choose Up to 2 Cultural Expertises ({character.culturalExpertises.length}/2)
            </h2>
            <p className="text-xs text-secondary">
              You automatically speak these languages, know everyday facts, and can roll Lore on
              obscure topics about them.
            </p>
          </div>
          {character.era !== 'custom' && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowAllEras((v) => !v)}
            >
              {showAllEras ? 'Filter to Current Era' : 'Show All Eras'}
            </button>
          )}
        </div>

        {character.culturalExpertises.length > 0 && (
          <div className="flex-row">
            {character.culturalExpertises.map((c) => (
              <button
                key={c}
                type="button"
                className="tag tag-brass"
                onClick={() => toggleCulture(c)}
                title="Click to remove"
              >
                <UserCheck size={12} /> {c} ×
              </button>
            ))}
          </div>
        )}

        <div className="grid-2">
          {visibleCultures.map((culture) => {
            const isSelected = character.culturalExpertises.includes(culture.name);
            const atLimit = !isSelected && character.culturalExpertises.length >= 2;
            return (
              <button
                key={culture.id}
                type="button"
                id={`culture-${culture.id}`}
                className="selectable-card stack-xs"
                data-selected={isSelected ? 'true' : 'false'}
                style={{ opacity: atLimit ? 0.55 : 1 }}
                disabled={atLimit}
                onClick={() => toggleCulture(culture.name)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '0.94rem' }}>{culture.name}</strong>
                  <span className="tag">{culture.region}</span>
                </div>
                <p className="text-xs text-secondary">{culture.description}</p>
                <p className="text-xs text-muted">
                  <strong>Tip:</strong> {culture.roleplayTip}
                </p>
              </button>
            );
          })}
        </div>

        {/* Custom Culture Entry */}
        <div className="flex-row" style={{ marginTop: '0.25rem' }}>
          <input
            type="text"
            className="input"
            style={{ maxWidth: 340 }}
            placeholder="Or add a custom culture / faction (e.g. Military Life)"
            value={customCulture}
            onChange={(e) => setCustomCulture(e.target.value)}
            disabled={character.culturalExpertises.length >= 2}
          />
          <button
            type="button"
            className="btn btn-sm"
            onClick={addCustomCulture}
            disabled={!customCulture.trim() || character.culturalExpertises.length >= 2}
          >
            <Plus size={14} /> Add Culture
          </button>
        </div>
      </section>
    </div>
  );
}
