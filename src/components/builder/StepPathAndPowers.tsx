'use client';

import React, { useState } from 'react';
import { BookOpen, Dices, Flame, Sparkles, ShieldAlert, Check } from 'lucide-react';
import type { Character, MetalId, MistbornEra } from '@/rules/core/types';
import {
  getStartingPathGrantedSkills,
  getStartingPathKeyTalent,
} from '@/rules/core/rules';
import {
  MISTBORN_HEROIC_PATHS,
  MISTBORN_METALBORN_PATHS,
  MISTBORN_METALS,
} from '@/rules/settings/mistborn';
import {
  rollAllomanticMetal,
  rollFeruchemicalMetal,
  rollMetallicArtDiscovery,
} from '@/rules/settings/mistborn/metalbornPaths';
import { METAL_QUADRANTS, METALS_MAP } from '@/rules/settings/mistborn/metals';
import { StepStormlightPathAndRadiance } from './StepStormlightPathAndRadiance';

const ALL_KEY_TALENTS = [
  'opportunist',
  'rousing_presence',
  'seek_quarry',
  'decisive_command',
  'erudition',
  'vigilant_stance',
  'misting_snap',
  'mistborn_snap',
  'ferring_heritage',
  'feruchemist_heritage',
  'twinborn_heritage',
];

export function StepPathAndPowers({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const [rollBanner, setRollBanner] = useState<string | null>(null);
  const [showAllEraMetals, setShowAllEraMetals] = useState(character.era === 'custom');

  if (character.settingId === 'stormlight') {
    return <StepStormlightPathAndRadiance character={character} onChange={onChange} />;
  }

  const mistbornEra: MistbornEra =
    character.era === 'era1' || character.era === 'era2' ? character.era : 'custom';

  const isKandra = character.ancestryId === 'kandra';
  const isMetalbornStart = Boolean(
    MISTBORN_METALBORN_PATHS.find((p) => p.id === character.startingPathId)
  );

  const eraMetalsAllomancy = MISTBORN_METALS.filter(
    (m) =>
      showAllEraMetals ||
      mistbornEra === 'custom' ||
      m.erasAvailable.includes(mistbornEra)
  ).filter((m) => m.id !== 'atium' || mistbornEra !== 'era2' || showAllEraMetals);

  const selectStartingPath = (
    pathId: string,
    metalbornType: Character['metalbornPathId'],
    customAllo?: MetalId[],
    customFeru?: MetalId[]
  ) => {
    // Re-apply granted starting skills cleanly without erasing user's extra skill choices
    const oldGranted = getStartingPathGrantedSkills(character.startingPathId);
    const newGranted = getStartingPathGrantedSkills(pathId);
    const nextSkills = { ...character.skills };
    for (const [sk, amt] of Object.entries(oldGranted)) {
      nextSkills[sk] = Math.max(0, (nextSkills[sk] ?? 0) - amt);
    }
    for (const [sk, amt] of Object.entries(newGranted)) {
      nextSkills[sk] = (nextSkills[sk] ?? 0) + amt;
    }

    // Swap starting key talent
    const oldKey = getStartingPathKeyTalent(character.startingPathId);
    const newKey = getStartingPathKeyTalent(pathId);
    const nextTalents = character.talents.filter((t) => t !== oldKey);
    if (!nextTalents.includes(newKey)) {
      nextTalents.unshift(newKey);
    }
    // Enforce mutual exclusivity of Metalborn key talents
    const mbKeys = ['misting_snap', 'mistborn_snap', 'ferring_heritage', 'feruchemist_heritage', 'twinborn_heritage'];
    const cleanedTalents = nextTalents.filter(
      (t) => !mbKeys.includes(t) || t === newKey
    );

    // Default metals for chosen Metalborn path
    let allo: MetalId[] = customAllo ?? [];
    let feru: MetalId[] = customFeru ?? [];

    if (!customAllo && !customFeru) {
      if (metalbornType === 'misting') {
        allo = character.allomanticMetals.length === 1 ? character.allomanticMetals : ['steel'];
      } else if (metalbornType === 'mistborn') {
        allo = eraMetalsAllomancy
          .filter((m) => m.id !== 'atium')
          .map((m) => m.id);
      } else if (metalbornType === 'ferring') {
        feru = character.feruchemicalMetals.length === 1 ? character.feruchemicalMetals : ['iron'];
      } else if (metalbornType === 'feruchemist') {
        feru = eraMetalsAllomancy
          .filter((m) => m.id !== 'atium')
          .map((m) => m.id);
      } else if (metalbornType === 'twinborn') {
        allo = character.allomanticMetals.length === 1 ? character.allomanticMetals : ['steel'];
        feru = character.feruchemicalMetals.length === 1 ? character.feruchemicalMetals : ['iron'];
      }
    }

    // Sync default goals
    const nextGoals = character.goals.filter((g) => g.type !== 'metalborn');
    if (allo.length > 0) {
      nextGoals.unshift({
        id: 'goal_train_power',
        title: 'Train Your Power',
        description: 'Master your Allomantic metal under pressure to unlock its Full Power and talent tree.',
        type: 'metalborn',
        stepsTotal: 3,
        stepsCompleted: character.level >= 2 ? 3 : 0,
        reward: 'Unlock Full Allomantic Power & Metal Talent Tree',
        completed: character.level >= 2,
      });
    }
    if (feru.length > 0) {
      nextGoals.unshift({
        id: 'goal_construct_metalmind',
        title: 'Construct Your Metalmind',
        description: 'Acquire or forge pure metalmind jewelry tuned to your Feruchemical heritage.',
        type: 'metalborn',
        stepsTotal: 3,
        stepsCompleted: character.level >= 2 ? 3 : 0,
        reward: 'Gain Forged Metalmind & Unlock Full Feruchemy Tree',
        completed: character.level >= 2,
      });
    }

    // Sync live metal trackers
    const allomancyState: Character['live']['allomancyState'] = {};
    allo.forEach((m) => {
      allomancyState[m] = character.live.allomancyState?.[m] ?? {
        metal: m,
        unlocked: character.level >= 2 || m === 'atium',
        vials: 4,
        burning: false,
        flaring: false,
        roundsRemaining: 0,
      };
    });

    const feruchemyState: Character['live']['feruchemyState'] = {};
    feru.forEach((m) => {
      feruchemyState[m] = character.live.feruchemyState?.[m] ?? {
        metal: m,
        form: `${METALS_MAP[m]?.name ?? m} Bracer`,
        charges: character.level >= 2 ? 3 : 0,
        maxCharges: 5,
        state: 'idle',
        intensity: 1,
      };
    });

    onChange({
      ...character,
      startingPathId: pathId,
      metalbornPathId: metalbornType,
      allomanticMetals: allo,
      feruchemicalMetals: feru,
      allomanticUnlockedMetals: character.level >= 2 ? [...allo] : allo.filter((m) => m === 'atium'),
      feruchemicalUnlockedMetals: character.level >= 2 ? [...feru] : [],
      skills: nextSkills,
      talents: cleanedTalents,
      goals: nextGoals,
      live: {
        ...character.live,
        allomancyState,
        feruchemyState,
      },
    });
  };

  const handleGeneticRoll = () => {
    if (isKandra) return;
    const disc = rollMetallicArtDiscovery(mistbornEra);
    if (disc.pathId === 'none') {
      setRollBanner(`d20 = ${disc.roll}: ${disc.label}`);
      selectStartingPath('agent', null, [], []);
      return;
    }

    if (disc.pathId === 'misting') {
      const mRoll = rollAllomanticMetal(mistbornEra);
      const m = METALS_MAP[mRoll.metal];
      setRollBanner(
        `Discovery d20 = ${disc.roll} (Misting) • Allomancy d20 = ${mRoll.roll} → ${m.name} (${m.mistingName})!`
      );
      selectStartingPath('misting', 'misting', [mRoll.metal], []);
    } else if (disc.pathId === 'ferring') {
      const fRoll = rollFeruchemicalMetal();
      const m = METALS_MAP[fRoll.metal];
      setRollBanner(
        `Discovery d20 = ${disc.roll} (Ferring) • Feruchemy d20 = ${fRoll.roll} → ${m.name} (${m.ferringName})!`
      );
      selectStartingPath('ferring', 'ferring', [], [fRoll.metal]);
    } else if (disc.pathId === 'twinborn') {
      const aRoll = rollAllomanticMetal(mistbornEra);
      const fRoll = rollFeruchemicalMetal();
      const ma = METALS_MAP[aRoll.metal];
      const mf = METALS_MAP[fRoll.metal];
      const compoundNote =
        aRoll.metal === fRoll.metal ? ' ★ SAME METAL — COMPOUNDER ELIGIBLE!' : ' ★ Alloyed Resonance Eligible!';
      setRollBanner(
        `Discovery d20 = ${disc.roll} (Twinborn!) • Allomancy (${aRoll.roll}): ${ma.name} (${ma.mistingName}) + Feruchemy (${fRoll.roll}): ${mf.name} (${mf.ferringName})${compoundNote}`
      );
      selectStartingPath('twinborn', 'twinborn', [aRoll.metal], [fRoll.metal]);
    } else if (disc.pathId === 'mistborn') {
      setRollBanner(`Discovery d20 = ${disc.roll} → LEGENDARY FULL MISTBORN!`);
      selectStartingPath('mistborn', 'mistborn');
    } else if (disc.pathId === 'feruchemist') {
      setRollBanner(`Discovery d20 = ${disc.roll} → FULL TERRIS FERUCHEMIST!`);
      selectStartingPath('feruchemist', 'feruchemist');
    }
  };

  const setSingleAllomancyMetal = (metal: MetalId) => {
    const unlocked = character.level >= 2 || metal === 'atium';
    onChange({
      ...character,
      allomanticMetals: [metal],
      allomanticUnlockedMetals: unlocked ? [metal] : [],
      live: {
        ...character.live,
        allomancyState: {
          [metal]: {
            metal,
            unlocked,
            vials: 4,
            burning: false,
            flaring: false,
            roundsRemaining: 0,
          },
        },
      },
    });
  };

  const setSingleFeruchemyMetal = (metal: MetalId) => {
    const unlocked = character.level >= 2;
    onChange({
      ...character,
      feruchemicalMetals: [metal],
      feruchemicalUnlockedMetals: unlocked ? [metal] : [],
      live: {
        ...character.live,
        feruchemyState: {
          [metal]: {
            metal,
            form: `${METALS_MAP[metal].name} Bracer`,
            charges: unlocked ? 3 : 0,
            maxCharges: 5,
            state: 'idle',
            intensity: 1,
          },
        },
      },
    });
  };

  const toggleUnlockedMetal = (art: 'allomancy' | 'feruchemy', metal: MetalId) => {
    if (art === 'allomancy') {
      const has = character.allomanticUnlockedMetals.includes(metal);
      const next = has
        ? character.allomanticUnlockedMetals.filter((m) => m !== metal)
        : [...character.allomanticUnlockedMetals, metal];
      onChange({
        ...character,
        allomanticUnlockedMetals: next,
        live: {
          ...character.live,
          allomancyState: {
            ...character.live.allomancyState,
            [metal]: {
              ...(character.live.allomancyState[metal] ?? {
                metal,
                vials: 4,
                burning: false,
                flaring: false,
                roundsRemaining: 0,
              }),
              unlocked: !has,
            },
          },
        },
      });
    } else {
      const has = character.feruchemicalUnlockedMetals.includes(metal);
      const next = has
        ? character.feruchemicalUnlockedMetals.filter((m) => m !== metal)
        : [...character.feruchemicalUnlockedMetals, metal];
      onChange({
        ...character,
        feruchemicalUnlockedMetals: next,
        live: {
          ...character.live,
          feruchemyState: {
            ...character.live.feruchemyState,
            [metal]: {
              ...(character.live.feruchemyState[metal] ?? {
                metal,
                form: `${METALS_MAP[metal].name} Metalmind`,
                charges: 3,
                maxCharges: 5,
                state: 'idle',
                intensity: 1,
              }),
              charges: !has ? 3 : 0,
            },
          },
        },
      });
    }
  };

  const activeMetalborn = MISTBORN_METALBORN_PATHS.find(
    (p) => p.id === character.metalbornPathId
  );

  // Check if Twinborn has same metal (Compounding) or different metals (Resonance)
  const twinAllo = character.allomanticMetals[0];
  const twinFeru = character.feruchemicalMetals[0];
  const isTwinSame =
    character.metalbornPathId === 'twinborn' && twinAllo && twinFeru && twinAllo === twinFeru;
  const isTwinDiff =
    character.metalbornPathId === 'twinborn' && twinAllo && twinFeru && twinAllo !== twinFeru;

  // Suppress unused constant lint cleanly
  void ALL_KEY_TALENTS;

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Paths = Flexible Talent Trees (No Multiclass Penalties!)</strong>
          <p className="text-sm text-secondary">
            In the Mistborn RPG, you can start at Level 1 on either a <strong>Heroic Path</strong>{' '}
            (like Warrior, Agent, or Scholar) OR directly on a <strong>Metalborn Path</strong>{' '}
            (Allomancy &amp; Feruchemy)! Humans even get a free bonus Heroic Path talent at Level 1,
            and ANY character can mix paths freely as they level up.
          </p>
        </div>
      </div>

      {/* Metalborn Paths Section */}
      <section className="stack-sm">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>Option A: Start on a Metalborn Path (Magic)</h2>
            <p className="text-xs text-secondary">
              Burn ingested metals (Allomancy) or store traits in metalminds (Feruchemy).
            </p>
          </div>
          {!isKandra && (
            <button
              type="button"
              id="btn-roll-genetics"
              className="btn btn-primary btn-sm"
              onClick={handleGeneticRoll}
            >
              <Dices size={15} /> Roll Random Genetics (d20)
            </button>
          )}
        </div>

        {rollBanner && (
          <div className="panel-recessed flex-between" style={{ borderColor: 'var(--border-accent)' }}>
            <span className="text-sm text-brass" style={{ fontWeight: 600 }}>
              <Sparkles size={14} style={{ display: 'inline', marginRight: 6 }} />
              {rollBanner}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setRollBanner(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {isKandra ? (
          <div className="panel-recessed flex-row">
            <ShieldAlert size={18} className="text-brass" />
            <p className="text-sm text-secondary">
              <strong>Kandra Ancestry Rule:</strong> Kandra cannot take Metalborn Paths (they rely
              on their Blessings, shapeshifting Disguises, and Heroic Paths below!).
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {MISTBORN_METALBORN_PATHS.map((mp) => {
              const selected = character.startingPathId === mp.id;
              const nonCanon =
                mistbornEra !== 'custom' && !mp.canonEras.includes(mistbornEra);
              return (
                <button
                  key={mp.id}
                  type="button"
                  id={`path-${mp.id}`}
                  className="selectable-card stack-xs"
                  data-selected={selected ? 'true' : 'false'}
                  onClick={() => selectStartingPath(mp.id, mp.id)}
                >
                  <div className="flex-between" style={{ width: '100%' }}>
                    <strong style={{ fontSize: '1rem' }}>{mp.name}</strong>
                    <div className="flex-row" style={{ gap: '0.25rem' }}>
                      {nonCanon && (
                        <span className="tag">
                          {mp.canonEras.includes('era1') ? 'Era 1 Canon' : 'Era 2 Canon'}
                        </span>
                      )}
                      <span className="tag tag-brass">Metalborn</span>
                    </div>
                  </div>
                  <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                    {mp.tagline}
                  </span>
                  <p className="text-xs text-secondary">{mp.beginnerExplanation}</p>
                  <div className="text-xs text-muted">
                    <strong>Starting Skills:</strong> {mp.startingSkillsText}
                  </div>
                  <div className="text-xs text-muted">
                    <strong>Like:</strong> {mp.exampleCharacters}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Metal Selection Panel when a Metalborn Path is Active */}
      {activeMetalborn && !isKandra && (
        <section className="panel stack-md" style={{ borderColor: 'var(--border-accent)' }}>
          <div className="flex-between">
            <div>
              <h2 style={{ fontSize: '1.08rem' }}>
                Choose Your Metallic Arts — {activeMetalborn.name}
              </h2>
              <p className="text-xs text-secondary">
                {activeMetalborn.metalChoiceMode === 'one_allomancy' &&
                  'Select the ONE Allomantic metal you can burn (or roll randomly!).'}
                {activeMetalborn.metalChoiceMode === 'one_feruchemy' &&
                  'Select the ONE Feruchemical metalmind you can store and tap.'}
                {activeMetalborn.metalChoiceMode === 'one_each' &&
                  'Pick ONE Allomantic metal AND ONE Feruchemical metal — match them for Compounding, or mix them for Alloyed Resonance!'}
                {activeMetalborn.metalChoiceMode === 'all_era_allomancy' &&
                  'Full Mistborn have Nascent access to all era metals — check off which metal pairs you have already unlocked Full Power for!'}
                {activeMetalborn.metalChoiceMode === 'all_era_feruchemy' &&
                  'Full Feruchemists can wield every era metalmind — check off which metalminds you have forged and unlocked!'}
              </p>
            </div>
            {mistbornEra !== 'custom' && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowAllEraMetals((v) => !v)}
              >
                {showAllEraMetals ? 'Era Canon Only' : 'Show All 17 Metals'}
              </button>
            )}
          </div>

          {isTwinSame && twinAllo && (
            <div className="teach-box">
              <Flame size={18} className="teach-box-icon" />
              <div className="text-sm">
                <strong>COMPOUNDER UNLOCKED ({METALS_MAP[twinAllo].name} / {METALS_MAP[twinAllo].name})!</strong>{' '}
                {METALS_MAP[twinAllo].compoundingSummary}
              </div>
            </div>
          )}
          {isTwinDiff && twinAllo && twinFeru && (
            <div className="teach-box">
              <Sparkles size={18} className="teach-box-icon" />
              <div className="text-sm">
                <strong>ALLOYED RESONANCE ({METALS_MAP[twinAllo].mistingName} + {METALS_MAP[twinFeru].ferringName})!</strong>{' '}
                Combining Allomantic <strong>{METALS_MAP[twinAllo].name}</strong> with Feruchemical{' '}
                <strong>{METALS_MAP[twinFeru].name}</strong> unlocks the unique Twinborn Alloyed Resonance talent!
              </div>
            </div>
          )}

          {/* ALLOMANCY PICKER (Misting or Twinborn) */}
          {(activeMetalborn.metalChoiceMode === 'one_allomancy' ||
            activeMetalborn.metalChoiceMode === 'one_each') && (
            <div className="stack-sm">
              <div className="flex-between">
                <strong className="text-sm text-brass">
                  Allomantic Metal (Burn with Investiture + WIL)
                </strong>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    const r = rollAllomanticMetal(mistbornEra);
                    setSingleAllomancyMetal(r.metal);
                  }}
                >
                  <Dices size={13} /> Random Allomancy
                </button>
              </div>
              {METAL_QUADRANTS.map((quad) => {
                const metalsInQuad = quad.metals
                  .map((id) => METALS_MAP[id])
                  .filter(
                    (m) =>
                      showAllEraMetals ||
                      mistbornEra === 'custom' ||
                      m.erasAvailable.includes(mistbornEra)
                  );
                if (metalsInQuad.length === 0) return null;
                return (
                  <div key={quad.id} className="stack-xs">
                    <span className="field-label" style={{ marginBottom: 0 }}>
                      {quad.name} — {quad.subtitle}
                    </span>
                    <div className="grid-2">
                      {metalsInQuad.map((m) => {
                        const sel = character.allomanticMetals.includes(m.id);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            id={`allo-metal-${m.id}`}
                            className="selectable-card stack-xs"
                            data-selected={sel ? 'true' : 'false'}
                            onClick={() => setSingleAllomancyMetal(m.id)}
                          >
                            <div className="flex-between" style={{ width: '100%' }}>
                              <strong>
                                {m.name} — {m.mistingName}
                              </strong>
                              <span className="tag">
                                {m.pushOrPull === 'push' ? 'Push' : 'Pull'} •{' '}
                                {m.internalOrExternal === 'internal' ? 'Internal' : 'External'}
                              </span>
                            </div>
                            <p className="text-xs text-secondary">{m.allomancySummary}</p>
                            <p className="text-xs text-brass">{m.allomancyBeginnerHook}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* FERUCHEMY PICKER (Ferring or Twinborn) */}
          {(activeMetalborn.metalChoiceMode === 'one_feruchemy' ||
            activeMetalborn.metalChoiceMode === 'one_each') && (
            <div className="stack-sm">
              <div className="flex-between">
                <strong className="text-sm text-brass">
                  Feruchemical Metalmind (Store &amp; Tap with INT)
                </strong>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    const r = rollFeruchemicalMetal();
                    setSingleFeruchemyMetal(r.metal);
                  }}
                >
                  <Dices size={13} /> Random Feruchemy
                </button>
              </div>
              {METAL_QUADRANTS.map((quad) => {
                const metalsInQuad = quad.metals
                  .map((id) => METALS_MAP[id])
                  .filter(
                    (m) =>
                      showAllEraMetals ||
                      mistbornEra === 'custom' ||
                      m.erasAvailable.includes(mistbornEra)
                  );
                if (metalsInQuad.length === 0) return null;
                return (
                  <div key={quad.id} className="stack-xs">
                    <span className="field-label" style={{ marginBottom: 0 }}>
                      {quad.name} — {quad.subtitle}
                    </span>
                    <div className="grid-2">
                      {metalsInQuad.map((m) => {
                        const sel = character.feruchemicalMetals.includes(m.id);
                        return (
                          <button
                            key={m.id}
                            type="button"
                            id={`feru-metal-${m.id}`}
                            className="selectable-card stack-xs"
                            data-selected={sel ? 'true' : 'false'}
                            onClick={() => setSingleFeruchemyMetal(m.id)}
                          >
                            <div className="flex-between" style={{ width: '100%' }}>
                              <strong>
                                {m.name} — {m.ferringName}
                              </strong>
                              <span className="tag tag-cognitive">Stores: {m.feruchemyTrait}</span>
                            </div>
                            <p className="text-xs text-secondary">{m.feruchemySummary}</p>
                            <p className="text-xs text-brass">{m.feruchemyBeginnerHook}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* FULL MISTBORN / FULL FERUCHEMIST UNLOCK CHECKLIST */}
          {(activeMetalborn.metalChoiceMode === 'all_era_allomancy' ||
            activeMetalborn.metalChoiceMode === 'all_era_feruchemy') && (
            <div className="stack-xs">
              <strong className="text-sm">
                Toggle Full Mastery vs. Nascent Metals (Click metals you’ve trained/forged):
              </strong>
              <div className="flex-row" style={{ gap: '0.4rem' }}>
                {(activeMetalborn.metalChoiceMode === 'all_era_allomancy'
                  ? character.allomanticMetals
                  : character.feruchemicalMetals
                ).map((mId) => {
                  const m = METALS_MAP[mId];
                  const isAllo = activeMetalborn.metalChoiceMode === 'all_era_allomancy';
                  const unlocked = isAllo
                    ? character.allomanticUnlockedMetals.includes(mId)
                    : character.feruchemicalUnlockedMetals.includes(mId);
                  return (
                    <button
                      key={mId}
                      type="button"
                      className={`btn btn-sm ${unlocked ? 'btn-active' : ''}`}
                      onClick={() => toggleUnlockedMetal(isAllo ? 'allomancy' : 'feruchemy', mId)}
                    >
                      {unlocked && <Check size={13} />}
                      {m.name} ({isAllo ? m.mistingName : m.feruchemyTrait})
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Heroic Starting Paths Section */}
      <section className="stack-sm">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.1rem' }}>
              Option B: Start on a Heroic Path (Martial, Social, Cunning, Scholarly)
            </h2>
            <p className="text-xs text-secondary">
              {isMetalbornStart
                ? 'You already selected a Metalborn Starting Path above — you can still pick up ANY of these Heroic Paths as Talents on Step 6!'
                : 'Choose your foundational profession. You can still Snap into a Metalborn Path later as you level up!'}
            </p>
          </div>
        </div>

        <div className="grid-2">
          {MISTBORN_HEROIC_PATHS.map((hp) => {
            const selected = character.startingPathId === hp.id;
            return (
              <button
                key={hp.id}
                type="button"
                id={`path-${hp.id}`}
                className="selectable-card stack-xs"
                data-selected={selected ? 'true' : 'false'}
                onClick={() => selectStartingPath(hp.id, null, [], [])}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong style={{ fontSize: '1rem' }}>{hp.name}</strong>
                  <span className="tag">Skill: {hp.startingSkill.replace('_', ' ')}</span>
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                  Key Talent: {hp.keyTalent.name}
                </span>
                <p className="text-xs text-secondary">{hp.tagline}</p>
                <div className="flex-row" style={{ gap: '0.3rem', marginTop: '0.15rem' }}>
                  {hp.specialties.map((sp) => (
                    <span key={sp.id} className="tag">
                      {sp.name}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted" style={{ marginTop: '0.2rem' }}>
                  <strong>Like:</strong> {hp.bookInspirations}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
