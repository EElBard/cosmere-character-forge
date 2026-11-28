'use client';

import React, { useState } from 'react';
import { BookOpen, Plus, Shield, Sparkles, UserCheck } from 'lucide-react';
import type { Character, KandraBlessingId, SingerFormId } from '@/rules/core/types';
import { KANDRA_BLESSINGS, SINGER_FORMS } from '@/rules/core/rules';
import { getSetting } from '@/rules/settings/registry';

const STARTING_SINGER_GROUPS: {
  talentId: string;
  label: string;
  forms: SingerFormId[];
  desc: string;
}[] = [
  {
    talentId: 'singer_forms_of_resolve',
    label: 'Forms of Resolve (Warform & Workform)',
    forms: ['warform', 'workform'],
    desc: 'Warform (+1 STR, Deflect 1 carapace, chasm leaps) & Workform (+1 WIL, ignore Exhaustion).',
  },
  {
    talentId: 'singer_forms_of_finesse',
    label: 'Forms of Finesse (Nimbleform & Artform)',
    forms: ['nimbleform', 'artform'],
    desc: 'Nimbleform (+1 SPD, stealthy agility) & Artform (+1 AWA, inspired crafting & artistry).',
  },
  {
    talentId: 'singer_forms_of_wisdom',
    label: 'Forms of Wisdom (Scholarform & Mediationform)',
    forms: ['scholarform', 'mediationform'],
    desc: 'Scholarform (+1 INT, Lore & study) & Mediationform (+1 PRE, calm diplomatic insight).',
  },
];

export function StepOrigins({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const setting = getSetting(character.settingId);
  const isStormlight = setting.id === 'stormlight';
  const [showAllEras, setShowAllEras] = useState(character.era === 'custom');
  const [customCulture, setCustomCulture] = useState('');

  const selectAncestry = (ancestryId: string) => {
    const nextTalents = character.talents.filter(
      (t) =>
        t !== 'natural_form' &&
        t !== 'kandra_disguise' &&
        t !== 'koloss_stamina' &&
        t !== 'change_form'
    );
    if (ancestryId === 'kandra') {
      nextTalents.push('natural_form', 'kandra_disguise');
    } else if (ancestryId === 'koloss_blooded') {
      nextTalents.push('koloss_stamina');
    } else if (ancestryId === 'singer') {
      nextTalents.push('change_form');
      if (
        !nextTalents.includes('singer_forms_of_resolve') &&
        !nextTalents.includes('singer_forms_of_finesse') &&
        !nextTalents.includes('singer_forms_of_wisdom')
      ) {
        nextTalents.push('singer_forms_of_resolve');
      }
    }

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
      singerForm: ancestryId === 'singer' ? character.singerForm || 'warform' : undefined,
      knownSingerForms:
        ancestryId === 'singer'
          ? character.knownSingerForms?.length
            ? character.knownSingerForms
            : ['dullform', 'mateform', 'warform', 'workform']
          : undefined,
      startingPathId: nextStartPath,
      metalbornPathId: nextMetalborn,
      allomanticMetals: nextAllo,
      feruchemicalMetals: nextFeru,
      attributes: nextAttrs,
      talents: Array.from(new Set(nextTalents)),
    });
  };

  const selectSingerFormGroup = (group: (typeof STARTING_SINGER_GROUPS)[number]) => {
    const cleaned = character.talents.filter(
      (t) =>
        t !== 'singer_forms_of_resolve' &&
        t !== 'singer_forms_of_finesse' &&
        t !== 'singer_forms_of_wisdom'
    );
    cleaned.push(group.talentId);
    const known: SingerFormId[] = Array.from(
      new Set<SingerFormId>([
        'dullform',
        'mateform',
        ...group.forms,
        ...(character.level >= 3 ? (['envoyform'] as SingerFormId[]) : []),
        ...(character.level >= 6 ? (['direform', 'stormform', 'nightform'] as SingerFormId[]) : []),
      ])
    );
    onChange({
      ...character,
      talents: Array.from(new Set(cleaned)),
      knownSingerForms: known,
      singerForm: group.forms[0],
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

  const visibleCultures = setting.cultures.filter(
    (c) => showAllEras || character.era === 'custom' || c.eras.includes(character.era)
  );

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Ancestry = Your Species • Cultures = Where You Grew Up</strong>
          <p className="text-sm text-secondary">
            {isStormlight
              ? 'On Roshar, Humans begin with a bonus Heroic Talent at Level 1, while Singers attune the Rhythms and bond spren during Highstorms to Change Form (Warform, Nimbleform, Scholarform, and more). Pick 2 Cultural Expertises for the languages and kingdoms you know.'
              : 'In the Cosmere RPG, your Ancestry gives special innate traits (Humans gain extra Heroic Talents; Kandra shapeshift with Blessings; Koloss-Blooded have towering Strength). Your 2 Cultural Expertises tell the table what languages you speak and which communities you know.'}
          </p>
        </div>
      </div>

      {/* Ancestry Cards */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '1.1rem' }}>1. Choose Your Ancestry</h2>
        <div className={setting.ancestries.length === 2 ? 'grid-2' : 'grid-3'}>
          {setting.ancestries.map((anc) => {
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

      {/* SINGER FORM SELECTOR (Stormlight) */}
      {character.ancestryId === 'singer' && (
        <section className="panel stack-md" style={{ borderColor: 'var(--border-accent)' }}>
          <div className="flex-between">
            <div className="flex-row">
              <Sparkles size={18} className="text-brass" />
              <h2 style={{ fontSize: '1.08rem' }}>Singer Starting Forms &amp; Active Form</h2>
            </div>
            <span className="tag tag-brass">Change Form Unlocked</span>
          </div>
          <p className="text-sm text-secondary">
            Choose your starting Singer Form specialization, then pick which Form you begin the
            campaign wearing. You can switch Forms live on your play sheet during Highstorms!
          </p>

          <div className="grid-3">
            {STARTING_SINGER_GROUPS.map((grp) => {
              const sel = character.talents.includes(grp.talentId);
              return (
                <button
                  key={grp.talentId}
                  type="button"
                  className="selectable-card stack-xs"
                  data-selected={sel ? 'true' : 'false'}
                  onClick={() => selectSingerFormGroup(grp)}
                >
                  <strong className="text-sm">{grp.label}</strong>
                  <span className="text-xs text-secondary">{grp.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="stack-xs">
            <span className="field-label" style={{ marginBottom: 0 }}>
              Active Starting Form (Applies Live Attribute &amp; Carapace Bonuses)
            </span>
            <div className="flex-row" style={{ gap: '0.4rem' }}>
              {(Object.keys(SINGER_FORMS) as SingerFormId[])
                .filter((fId) => {
                  const f = SINGER_FORMS[fId];
                  if (f.group === 'power' && character.level < 6 && character.era !== 'custom') {
                    return false;
                  }
                  return true;
                })
                .map((fId) => {
                  const f = SINGER_FORMS[fId];
                  const active = character.singerForm === fId;
                  return (
                    <button
                      key={fId}
                      type="button"
                      className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                      onClick={() =>
                        onChange({
                          ...character,
                          singerForm: fId,
                          knownSingerForms: Array.from(
                            new Set<SingerFormId>([
                              ...(character.knownSingerForms ?? ['dullform', 'mateform']),
                              fId,
                            ])
                          ),
                        })
                      }
                      title={f.shortBenefit}
                    >
                      {f.name}
                    </button>
                  );
                })}
            </div>
            {character.singerForm && SINGER_FORMS[character.singerForm] && (
              <div className="panel-recessed text-xs">
                <strong className="text-brass">
                  {SINGER_FORMS[character.singerForm].name}:
                </strong>{' '}
                {SINGER_FORMS[character.singerForm].shortBenefit}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Kandra Blessing & Disguise Section (Mistborn) */}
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
                  const val =
                    character.kandraDisguise?.[field] ?? (field === 'bodyStrength' ? 0 : 1);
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
                              [field]: Math.max(0, Math.min(4, Number(e.target.value) || 0)),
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

      {/* Cultural Expertises (Choose 2) */}
      <section className="stack-sm">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>
              2. Pick 2 {setting.worldName} Cultural Expertises ({character.culturalExpertises.length}/2)
            </h2>
            <p className="text-xs text-secondary">
              Pick where you grew up + where you travel or work now. You automatically know their
              languages, etiquette, and local lore.
            </p>
          </div>
          {!isStormlight && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowAllEras((v) => !v)}
            >
              {showAllEras ? 'Filter to Current Era' : 'Show All Eras'}
            </button>
          )}
        </div>

        <div className="grid-2">
          {visibleCultures.map((c) => {
            const selected = character.culturalExpertises.includes(c.name);
            const disabled = !selected && character.culturalExpertises.length >= 2;
            return (
              <button
                key={c.id}
                type="button"
                id={`culture-${c.id}`}
                className="selectable-card stack-xs"
                data-selected={selected ? 'true' : 'false'}
                disabled={disabled}
                style={{ opacity: disabled ? 0.55 : 1 }}
                onClick={() => toggleCulture(c.name)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '0.96rem' }}>{c.name}</strong>
                  <span className="tag">{c.region}</span>
                </div>
                <p className="text-xs text-secondary">{c.description}</p>
                <span className="text-xs text-muted">
                  <UserCheck size={11} style={{ display: 'inline', marginRight: 4 }} />
                  Names: {c.exampleNames.slice(0, 4).join(', ')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom Culture Entry */}
        <div className="panel panel-compact flex-row" style={{ gap: '0.5rem' }}>
          <input
            type="text"
            className="input"
            style={{ flex: 1 }}
            placeholder="Or add a custom hometown / faction culture..."
            value={customCulture}
            onChange={(e) => setCustomCulture(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addCustomCulture();
            }}
          />
          <button
            type="button"
            className="btn btn-sm"
            disabled={!customCulture.trim() || character.culturalExpertises.length >= 2}
            onClick={addCustomCulture}
          >
            <Plus size={14} /> Add Culture
          </button>
        </div>
      </section>
    </div>
  );
}
