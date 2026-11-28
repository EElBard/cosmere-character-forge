'use client';

import React from 'react';
import { BookOpen, Compass, Sparkles, Wand2 } from 'lucide-react';
import type { Character, SettingEra } from '@/rules/core/types';
import {
  ADVANCEMENT_TABLE,
  createBlankCharacter,
  getLevelBudgets,
  TIER_NAMES,
} from '@/rules/core/rules';
import { COSMERE_SETTINGS, getSetting } from '@/rules/settings/registry';
import { buildCharacterFromArchetype } from '@/lib/archetypeBuilder';
import { useAppUi } from '@/components/providers/ThemeContext';
import type { QuickArchetypeDefinition } from '@/rules/settings/types';

export function StepConceptEra({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const { openGlossaryAt } = useAppUi();
  const setting = getSetting(character.settingId);
  const isStormlight = setting.id === 'stormlight';

  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    character.attributes.intellect
  );
  const currentRow = ADVANCEMENT_TABLE[Math.max(0, Math.min(19, character.level - 1))];

  const switchWorld = (nextSettingId: 'mistborn' | 'stormlight') => {
    if (nextSettingId === character.settingId) return;
    const fresh = createBlankCharacter(character.id, nextSettingId);
    onChange({
      ...fresh,
      level: character.level,
      name: character.name,
      playerName: character.playerName,
      pronouns: character.pronouns,
      concept: character.concept,
    });
  };

  const applyArchetype = (arch: QuickArchetypeDefinition) => {
    const built = buildCharacterFromArchetype(arch, character.level);
    onChange({
      ...built,
      id: character.id,
      name: character.name || built.name,
      playerName: character.playerName,
      pronouns: character.pronouns,
    });
  };

  const handleLevelChange = (newLevel: number) => {
    const lv = Math.max(1, Math.min(20, newLevel));
    const autoUnlockAllo =
      lv >= 2 && character.allomanticUnlockedMetals.length === 0
        ? [...character.allomanticMetals]
        : character.allomanticUnlockedMetals;
    const autoUnlockFeru =
      lv >= 2 && character.feruchemicalUnlockedMetals.length === 0
        ? [...character.feruchemicalMetals]
        : character.feruchemicalUnlockedMetals;

    onChange({
      ...character,
      level: lv,
      allomanticUnlockedMetals: autoUnlockAllo,
      feruchemicalUnlockedMetals: autoUnlockFeru,
    });
  };

  return (
    <div className="stack-lg">
      {/* Beginner Welcome Callout */}
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Zero prior Cosmere RPG, Mistborn, or Stormlight knowledge needed!</strong>
          <p className="text-sm text-secondary">
            Pick your Cosmere world below — <strong>Mistborn (Scadrial)</strong> or{' '}
            <strong>The Stormlight Archive (Roshar)</strong>. Every step explains what your choices
            mean at the gaming table, and you can build from scratch or jump-start with an iconic
            archetype at any level from 1 to 20.
          </p>
          <div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ paddingLeft: 0 }}
              onClick={() => openGlossaryAt('')}
            >
              Open Interactive Rules Guide →
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Setting World Selector (BOTH ACTIVE!) */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.1rem' }}>1. Choose Your Cosmere World</h2>
          <span className="tag tag-brass">Mistborn &amp; Stormlight Active</span>
        </div>
        <div className="grid-2">
          {COSMERE_SETTINGS.map((s) => {
            const isActive = s.id === character.settingId;
            return (
              <button
                key={s.id}
                type="button"
                id={`world-${s.id}`}
                className="selectable-card stack-xs"
                data-selected={isActive ? 'true' : 'false'}
                onClick={() => switchWorld(s.id as 'mistborn' | 'stormlight')}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '1.02rem' }}>
                    {s.name} — {s.worldName}
                  </strong>
                  <span className={`tag ${isActive ? 'tag-brass' : ''}`}>
                    {isActive ? 'Selected' : s.investedSystemName}
                  </span>
                </div>
                <p className="text-xs text-secondary">{s.tagline}</p>
                <span className="text-xs text-muted">
                  Currency: {s.currencyPrimary} / {s.currencySecondary} •{' '}
                  {s.ancestries.map((a) => a.name).join(', ')}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Era / Campaign Selector */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.1rem' }}>
            2. {isStormlight ? 'Stormlight Campaign Era' : 'Mistborn Era of Play'}
          </h2>
          <span className="text-xs text-muted">
            {isStormlight
              ? 'Sets Roshar timeline, Radiant & Singer campaign tone'
              : 'Shapes canon metals, cultures & gear'}
          </span>
        </div>
        <div className="grid-3">
          {setting.eras.map((era) => {
            const selected = character.era === era.id;
            return (
              <button
                key={era.id}
                type="button"
                id={`era-${era.id}`}
                className="selectable-card"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => onChange({ ...character, era: era.id as SettingEra })}
              >
                <div className="flex-between" style={{ width: '100%', marginBottom: '0.3rem' }}>
                  <strong style={{ fontSize: '0.96rem' }}>{era.name}</strong>
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600, marginBottom: '0.35rem' }}>
                  {era.subtitle}
                </span>
                <p className="text-xs text-secondary">{era.vibe}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Target Starting Level (1–20) */}
      <section className="panel stack-sm">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>3. Starting Level (1 – 20)</h2>
            <p className="text-xs text-secondary">
              Build a fresh Level 1 rookie OR jump straight into a Tier 2–4 campaign — all attribute,
              skill, health, and talent budgets scale automatically!
            </p>
          </div>
          <div className="stepper-controls">
            <button
              type="button"
              id="btn-level-dec"
              className="stepper-btn"
              disabled={character.level <= 1}
              onClick={() => handleLevelChange(character.level - 1)}
            >
              −
            </button>
            <span
              className="font-mono"
              style={{
                minWidth: 56,
                textAlign: 'center',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--accent-brass-bright)',
              }}
            >
              Lv {character.level}
            </span>
            <button
              type="button"
              id="btn-level-inc"
              className="stepper-btn"
              disabled={character.level >= 20}
              onClick={() => handleLevelChange(character.level + 1)}
            >
              +
            </button>
          </div>
        </div>

        <input
          type="range"
          min={1}
          max={20}
          value={character.level}
          onChange={(e) => handleLevelChange(Number(e.target.value))}
          aria-label="Character Level Slider"
          style={{ width: '100%', accentColor: 'var(--accent-brass)' }}
        />

        <div className="flex-row" style={{ gap: '0.45rem' }}>
          <span className="tag tag-brass">{TIER_NAMES[currentRow.tier]}</span>
          <span className="tag">Attr Pts: {budgets.attributePointsTotal}</span>
          <span className="tag">Max Attr: {budgets.maxAttribute}</span>
          <span className="tag">Chosen Skills: {budgets.totalChosenSkillRanks}</span>
          <span className="tag">Max Skill Rank: {budgets.maxSkillRank}</span>
          <span className="tag">
            Talents: {budgets.regularTalentsTotal}
            {budgets.ancestryBonusTalentsTotal > 0
              ? ` + ${budgets.ancestryBonusTalentsTotal} Ancestry`
              : ''}
          </span>
        </div>
      </section>

      {/* Character Name & Identity */}
      <section className="panel stack-sm">
        <h2 style={{ fontSize: '1.1rem' }}>4. Character Identity</h2>
        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="char-name">
              Character Name
            </label>
            <input
              id="char-name"
              type="text"
              className="input"
              placeholder={
                isStormlight
                  ? 'e.g., Kaladin, Shallan, Adolin, Venli, Lift, Rlain...'
                  : 'e.g., Kelsier, Waxillium, Vin, Colette Demoux...'
              }
              value={character.name}
              onChange={(e) => onChange({ ...character, name: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="player-name">
              Player Name (Optional)
            </label>
            <input
              id="player-name"
              type="text"
              className="input"
              placeholder="Your name for the tabletop sheet"
              value={character.playerName}
              onChange={(e) => onChange({ ...character, playerName: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="char-pronouns">
              Pronouns (Optional)
            </label>
            <input
              id="char-pronouns"
              type="text"
              className="input"
              placeholder="e.g., she/her, he/him, they/them"
              value={character.pronouns}
              onChange={(e) => onChange({ ...character, pronouns: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="char-concept">
              One-Line Concept
            </label>
            <input
              id="char-concept"
              type="text"
              className="input"
              placeholder={
                isStormlight
                  ? 'e.g., Alethi spearman protecting bridge crews on the Shattered Plains'
                  : 'e.g., Skaa Coinshot courier escaping House Venture'
              }
              value={character.concept}
              onChange={(e) => onChange({ ...character, concept: e.target.value })}
            />
          </div>
        </div>
      </section>

      {/* Optional Quick-Start Archetype Templates */}
      <section className="stack-sm">
        <div className="flex-between">
          <div className="flex-row">
            <Wand2 size={17} className="text-brass" />
            <h2 style={{ fontSize: '1.1rem' }}>
              Optional: Jump-Start with a {setting.name} Archetype
            </h2>
          </div>
          <span className="text-xs text-muted">Pre-fills a playable build you can freely tweak!</span>
        </div>

        <div className="grid-2">
          {setting.quickArchetypes.map((arch) => (
            <button
              key={arch.id}
              type="button"
              id={`archetype-${arch.id}`}
              className="selectable-card stack-xs"
              onClick={() => applyArchetype(arch)}
            >
              <div className="flex-between" style={{ width: '100%' }}>
                <strong style={{ fontSize: '0.96rem' }}>{arch.name}</strong>
                <span className="tag tag-brass">
                  <Sparkles size={11} />
                  {arch.era === 'era1'
                    ? 'Era 1'
                    : arch.era === 'era2'
                    ? 'Era 2'
                    : arch.era === 'war_of_reckoning'
                    ? 'Shattered Plains'
                    : 'True Desolation'}
                </span>
              </div>
              <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                {arch.subtitle}
              </span>
              <p className="text-xs text-secondary">{arch.playstyleSummary}</p>
              <div className="text-xs text-muted flex-row" style={{ marginTop: '0.2rem' }}>
                <Compass size={12} /> Click to load archetype
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
