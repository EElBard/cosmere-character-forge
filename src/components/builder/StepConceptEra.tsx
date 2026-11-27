'use client';

import React from 'react';
import { BookOpen, Compass, Sparkles, Wand2 } from 'lucide-react';
import type { Character, MetalId, MistbornEra } from '@/rules/core/types';
import {
  ADVANCEMENT_TABLE,
  getLevelBudgets,
  getStartingPathGrantedSkills,
  getStartingPathKeyTalent,
  TIER_NAMES,
} from '@/rules/core/rules';
import { COSMERE_SETTINGS } from '@/rules/settings/registry';
import {
  MISTBORN_ERAS,
  MISTBORN_QUICK_ARCHETYPES,
  MISTBORN_STARTING_KITS,
} from '@/rules/settings/mistborn';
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
  const budgets = getLevelBudgets(
    character.level,
    character.ancestryId,
    character.attributes.intellect
  );
  const currentRow = ADVANCEMENT_TABLE[Math.max(0, Math.min(19, character.level - 1))];

  const applyArchetype = (arch: QuickArchetypeDefinition) => {
    const granted = getStartingPathGrantedSkills(arch.startingPathId);
    const mergedSkills: Record<string, number> = { ...granted };
    for (const [k, v] of Object.entries(arch.chosenSkills)) {
      mergedSkills[k] = (mergedSkills[k] ?? 0) + v;
    }

    const keyTalent = getStartingPathKeyTalent(arch.startingPathId);
    const talents = [keyTalent];
    if (arch.ancestryId === 'human' && arch.bonusTalentId && !talents.includes(arch.bonusTalentId)) {
      talents.push(arch.bonusTalentId);
    }
    if (arch.ancestryId === 'kandra') {
      talents.push('natural_form', 'kandra_disguise');
    }
    if (arch.ancestryId === 'koloss_blooded') {
      talents.push('koloss_stamina');
    }

    const kit = MISTBORN_STARTING_KITS.find((k) => k.id === arch.startingKitId);
    const isEra1 = arch.era === 'era1';
    const rawWeapons = kit ? (isEra1 ? kit.era1Weapons : kit.era2Weapons) : [];
    const rawItems = kit ? (isEra1 ? kit.era1Items : kit.era2Items) : [];

    const allomanticMetals = arch.allomanticMetals as MetalId[];
    const feruchemicalMetals = arch.feruchemicalMetals as MetalId[];
    const unlockAllo =
      Boolean(kit?.completesAllomancyGoal) || character.level >= 2 ? [...allomanticMetals] : [];
    const unlockFeru =
      Boolean(kit?.completesFeruchemyGoal) || character.level >= 2 ? [...feruchemicalMetals] : [];

    const allomancyState: Character['live']['allomancyState'] = {};
    allomanticMetals.forEach((m) => {
      allomancyState[m] = {
        metal: m,
        unlocked: unlockAllo.includes(m) || m === 'atium',
        vials: 4,
        burning: false,
        flaring: false,
        roundsRemaining: 0,
      };
    });

    const feruchemyState: Character['live']['feruchemyState'] = {};
    feruchemicalMetals.forEach((m) => {
      feruchemyState[m] = {
        metal: m,
        form: `${m[0].toUpperCase()}${m.slice(1)} Bracer`,
        charges: unlockFeru.includes(m) ? 3 : 0,
        maxCharges: 5,
        state: 'idle',
        intensity: 1,
      };
    });

    onChange({
      ...character,
      era: arch.era,
      name: character.name || arch.name,
      concept: arch.subtitle,
      ancestryId: arch.ancestryId,
      kandraBlessing: arch.kandraBlessing,
      kandraDisguise:
        arch.ancestryId === 'kandra'
          ? {
              active: true,
              bodyName: 'Commoner Disguise',
              bodyStrength: 0,
              bodySpeed: 1,
              bodyAwareness: 1,
            }
          : undefined,
      culturalExpertises: [...arch.cultures],
      startingPathId: arch.startingPathId,
      metalbornPathId: arch.metalbornPathId ?? null,
      allomanticMetals,
      feruchemicalMetals,
      allomanticUnlockedMetals: unlockAllo,
      feruchemicalUnlockedMetals: unlockFeru,
      attributes: { ...arch.attributes },
      skills: mergedSkills,
      talents,
      startingKitId: arch.startingKitId,
      weapons: rawWeapons.map((w, i) => ({ ...w, id: `w_${i}_${Date.now()}` })),
      armor: (kit?.armor ?? []).map((a, i) => ({ ...a, id: `a_${i}_${Date.now()}` })),
      items: rawItems.map((it, i) => ({ ...it, id: `it_${i}_${Date.now()}` })),
      currency: {
        primary: kit?.boxings ?? 15,
        secondary: kit?.clips ?? 0,
      },
      purpose: arch.purpose,
      obstacle: arch.obstacle,
      live: {
        ...character.live,
        allomancyState,
        feruchemyState,
      },
    });
  };

  const handleLevelChange = (newLevel: number) => {
    const lv = Math.max(1, Math.min(20, newLevel));
    // At higher levels (2+), Metalborn characters typically already unlocked full powers for their chosen metals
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
          <strong>Zero prior Cosmere RPG or Mistborn knowledge needed!</strong>
          <p className="text-sm text-secondary">
            Every step explains what your choices mean at the gaming table. You can start from one of
            the curated Mistborn archetypes below or build completely from scratch at any level from
            1 to 20.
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

      {/* Multi-Setting Selector */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.1rem' }}>1. Cosmere World</h2>
          <span className="tag">Multi-World Ready</span>
        </div>
        <div className="grid-2">
          {COSMERE_SETTINGS.map((setting) => {
            const isActive = setting.id === character.settingId;
            const locked = setting.status === 'coming_soon';
            return (
              <div
                key={setting.id}
                className="selectable-card"
                data-selected={isActive ? 'true' : 'false'}
                style={{ opacity: locked ? 0.65 : 1, cursor: locked ? 'default' : 'pointer' }}
              >
                <div className="flex-between" style={{ marginBottom: '0.35rem' }}>
                  <strong style={{ fontSize: '1rem' }}>
                    {setting.name} — {setting.worldName}
                  </strong>
                  <span className={`tag ${locked ? '' : 'tag-brass'}`}>
                    {locked ? 'Coming Soon' : 'Active'}
                  </span>
                </div>
                <p className="text-sm text-secondary">{setting.tagline}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Era of Play Selector */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 style={{ fontSize: '1.1rem' }}>2. Mistborn Era of Play</h2>
          <span className="text-xs text-muted">Shapes canon metals, cultures & gear</span>
        </div>
        <div className="grid-3">
          {MISTBORN_ERAS.map((era) => {
            const selected = character.era === era.id;
            return (
              <button
                key={era.id}
                type="button"
                id={`era-${era.id}`}
                className="selectable-card"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => onChange({ ...character, era: era.id as MistbornEra })}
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
              Build a fresh Level 1 rookie OR jump straight into a Tier 2–4 veteran campaign — all
              budgets scale automatically!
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
              placeholder="e.g., Kelsier, Waxillium, Vin, Colette Demoux..."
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
              placeholder="e.g., Skaa Coinshot courier escaping House Venture"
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
            <h2 style={{ fontSize: '1.1rem' }}>Optional: Jump-Start with an Iconic Archetype</h2>
          </div>
          <span className="text-xs text-muted">Pre-fills a playable build you can freely tweak!</span>
        </div>

        <div className="grid-2">
          {MISTBORN_QUICK_ARCHETYPES.map((arch) => (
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
                  {arch.era === 'era1' ? 'Era 1' : 'Era 2'}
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
