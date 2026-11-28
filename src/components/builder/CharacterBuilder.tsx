'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Play, Save } from 'lucide-react';
import { nanoid } from 'nanoid';
import type { Character } from '@/rules/core/types';
import { computeDerivedStats, createBlankCharacter } from '@/rules/core/rules';
import { getLocalCharacter, saveCharacterHybrid } from '@/lib/storage';
import { useAppUi } from '@/components/providers/ThemeContext';
import { StepConceptEra } from './StepConceptEra';
import { StepOrigins } from './StepOrigins';
import { StepPathAndPowers } from './StepPathAndPowers';
import { StepAttributes } from './StepAttributes';
import { StepSkillsExpertises } from './StepSkillsExpertises';
import { StepTalents } from './StepTalents';
import { StepEquipment } from './StepEquipment';
import { StepStory } from './StepStory';
import { StepKnowYourCharacter } from './StepKnowYourCharacter';
import { LiveSummaryPanel } from './LiveSummaryPanel';
import { ShareModal } from '@/components/sheet/ShareModal';

const BUILDER_STEPS = [
  { id: 'concept', title: 'Concept & Level' },
  { id: 'origins', title: 'Origins & Culture' },
  { id: 'paths', title: 'Path & Metals' },
  { id: 'attributes', title: 'Attributes' },
  { id: 'skills', title: 'Skills & Expertises' },
  { id: 'talents', title: 'Talents' },
  { id: 'equipment', title: 'Equipment' },
  { id: 'story', title: 'Story & Goals' },
  { id: 'playbook', title: 'Know Your Character' },
];

export function CharacterBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { splitViewport } = useAppUi();

  const [step, setStep] = useState(0);
  const [character, setCharacter] = useState<Character>(() =>
    createBlankCharacter(nanoid(12))
  );
  const [loaded, setLoaded] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const editId = searchParams?.get('id');
    const initSetting = searchParams?.get('setting');
    Promise.resolve().then(() => {
      if (!active) return;
      if (editId) {
        const existing = getLocalCharacter(editId);
        if (existing) {
          setCharacter(existing);
        }
      } else if (initSetting === 'stormlight') {
        setCharacter(createBlankCharacter(nanoid(12), 'stormlight'));
      }
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [searchParams]);

  // Auto-save quietly on edits once loaded
  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => {
      if (character.name.trim() || character.talents.length > 1 || character.weapons.length > 0) {
        void saveCharacterHybrid(character, false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [character, loaded]);

  const handleSave = async (redirectToSheet = false) => {
    const stats = computeDerivedStats(character);
    const finalized: Character = {
      ...character,
      name:
        character.name.trim() ||
        (character.settingId === 'stormlight'
          ? 'Unnamed Rosharan Hero'
          : 'Unnamed Scadrian Hero'),
      live: {
        ...character.live,
        currentHealth: Math.min(character.live.currentHealth || stats.maxHealth, stats.maxHealth),
        currentFocus: Math.min(character.live.currentFocus || stats.maxFocus, stats.maxFocus),
        currentInvestiture: Math.min(
          character.live.currentInvestiture || stats.maxInvestiture,
          stats.maxInvestiture
        ),
      },
    };
    setCharacter(finalized);
    await saveCharacterHybrid(finalized, true);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
    if (redirectToSheet) {
      router.push(`/character/${finalized.id}`);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return <StepConceptEra character={character} onChange={setCharacter} />;
      case 1:
        return <StepOrigins character={character} onChange={setCharacter} />;
      case 2:
        return <StepPathAndPowers character={character} onChange={setCharacter} />;
      case 3:
        return <StepAttributes character={character} onChange={setCharacter} />;
      case 4:
        return <StepSkillsExpertises character={character} onChange={setCharacter} />;
      case 5:
        return <StepTalents character={character} onChange={setCharacter} />;
      case 6:
        return <StepEquipment character={character} onChange={setCharacter} />;
      case 7:
        return <StepStory character={character} onChange={setCharacter} />;
      case 8:
        return (
          <StepKnowYourCharacter
            character={character}
            onFinishAndPlay={() => void handleSave(true)}
            onShare={() => setShareOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  const isStormlight = character.settingId === 'stormlight';
  const stepList = BUILDER_STEPS.map((s) =>
    s.id === 'paths'
      ? { ...s, title: isStormlight ? 'Path & Radiance' : 'Path & Metals' }
      : s
  );

  return (
    <div className="container" style={{ paddingBlock: '1.25rem 3.5rem' }}>
      {/* Builder Top Heading + Quick Save */}
      <div className="flex-between" style={{ marginBottom: '0.65rem' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.85rem)' }}>
            {isStormlight ? 'Stormlight Character Forge' : 'Mistborn Character Forge'}
          </h1>
          <p className="text-xs text-secondary">
            Step {step + 1} of {stepList.length}: <strong>{stepList[step].title}</strong>
          </p>
        </div>

        <div className="flex-row">
          <button
            type="button"
            id="btn-builder-save"
            className="btn btn-sm"
            onClick={() => void handleSave(false)}
          >
            <Save size={14} /> {savedNotice ? 'Saved!' : 'Save Draft'}
          </button>
          <button
            type="button"
            id="btn-builder-play-now"
            className="btn btn-primary btn-sm"
            onClick={() => void handleSave(true)}
          >
            <Play size={14} /> Open Play Sheet
          </button>
        </div>
      </div>

      {/* Clickable 9-Step Navigation Strip */}
      <nav className="stepper-bar" aria-label="Character creation steps">
        {stepList.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            id={`step-tab-${s.id}`}
            className="step-pill"
            data-active={idx === step ? 'true' : 'false'}
            data-done={idx < step ? 'true' : 'false'}
            onClick={() => {
              setStep(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="step-num">{idx + 1}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </nav>

      {/* Main Responsive Workspace (Desktop Grid or Native Split-Viewport Layout) */}
      <div className={splitViewport ? 'split-workspace' : 'builder-grid'} style={{ marginTop: '0.75rem' }}>
        {splitViewport && (
          <div className="split-pane-left">
            <LiveSummaryPanel character={character} onJumpToStep={setStep} />
          </div>
        )}

        <div className={splitViewport ? 'split-pane-right stack-lg' : 'stack-lg'}>
          {renderStepContent()}

          {/* Bottom Step Navigation */}
          <div
            className="panel flex-between"
            style={{ marginTop: '0.5rem' }}
          >
            <button
              type="button"
              id="btn-prev-step"
              className="btn"
              disabled={step === 0}
              onClick={() => {
                setStep((s) => Math.max(0, s - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <ChevronLeft size={16} /> Previous
            </button>

            <span className="text-xs text-muted font-mono">
              {step + 1} / {stepList.length}
            </span>

            {step < stepList.length - 1 ? (
              <button
                type="button"
                id="btn-next-step"
                className="btn btn-primary"
                onClick={() => {
                  setStep((s) => Math.min(stepList.length - 1, s + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Next: {stepList[step + 1].title} <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                id="btn-complete-builder"
                className="btn btn-primary"
                onClick={() => void handleSave(true)}
              >
                <Play size={16} /> Launch Play Sheet
              </button>
            )}
          </div>
        </div>

        {!splitViewport && (
          <div className="sticky-sidebar">
            <LiveSummaryPanel character={character} onJumpToStep={setStep} />
          </div>
        )}
      </div>

      {shareOpen && (
        <ShareModal character={character} onClose={() => setShareOpen(false)} />
      )}
    </div>
  );
}
