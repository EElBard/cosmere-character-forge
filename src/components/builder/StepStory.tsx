'use client';

import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Plus, Target, Trash2 } from 'lucide-react';
import type { Character } from '@/rules/core/types';

const MISTBORN_PURPOSE_PROMPTS = [
  'Topple a corrupt Great House or Set syndicate from the shadows.',
  'Protect the innocent and bring honest justice to the Roughs.',
  'Uncover lost pre-Catacendre secrets and Cosmere lore.',
  'Earn enough boxings to buy freedom for my family and crew.',
  'Master my Metallic Arts and prove I am more than my bloodline.',
];

const STORMLIGHT_PURPOSE_PROMPTS = [
  'Protect those who cannot protect themselves across the Shattered Plains.',
  'Uncover the hidden truth behind the returning Desolation and Ghostbloods.',
  'Seek freedom and dignity for every Singer and darkeyes bound in chains.',
  'Push Roshar’s Fabrial science and surgical medicine to save lives.',
  'Uphold honor and prove worthy of a Radiant spren bond.',
];

const MISTBORN_OBSTACLE_PROMPTS = [
  'Haunted by distrust — assumes every ally is hiding a knife.',
  'Reckless curiosity that pulls me straight into deadly traps.',
  'Stubborn pride that refuses to back down from a challenge.',
  'Hides deep guilt behind dry humor and clever masks.',
  'Quick to flare metals or draw steel before asking questions.',
];

const STORMLIGHT_OBSTACLE_PROMPTS = [
  'Carries deep survivor’s guilt over comrades I could not save.',
  'Hides painful truths behind clever masks and quiet misdirection.',
  'Distrusts highlords and lighteyes after years of broken promises.',
  'Torn between loyalty to ancient traditions and doing what is right.',
  'Quick to leap headfirst into chasms and duels before thinking.',
];

export function StepStory({
  character,
  onChange,
}: {
  character: Character;
  onChange: (next: Character) => void;
}) {
  const isStormlight = character.settingId === 'stormlight';
  const purposePrompts = isStormlight ? STORMLIGHT_PURPOSE_PROMPTS : MISTBORN_PURPOSE_PROMPTS;
  const obstaclePrompts = isStormlight ? STORMLIGHT_OBSTACLE_PROMPTS : MISTBORN_OBSTACLE_PROMPTS;
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalReward, setNewGoalReward] = useState('');

  const addGoal = () => {
    const title = newGoalTitle.trim();
    if (!title) return;
    onChange({
      ...character,
      goals: [
        ...character.goals,
        {
          id: `goal_${Date.now()}`,
          title,
          description: '',
          type: 'personal',
          stepsTotal: 3,
          stepsCompleted: 0,
          reward: newGoalReward.trim() || 'GM Story Reward / Patron / Rare Gear',
          completed: false,
        },
      ],
    });
    setNewGoalTitle('');
    setNewGoalReward('');
  };

  return (
    <div className="stack-lg">
      <div className="teach-box">
        <BookOpen size={18} className="teach-box-icon" />
        <div className="stack-xs">
          <strong>Your Story Fuels the Plot Die &amp; Unlocks Rewards!</strong>
          <p className="text-sm text-secondary">
            In the Cosmere RPG, your <strong>Purpose</strong> (what drives you),{' '}
            <strong>Obstacle</strong> (your inner flaw), and <strong>Goals</strong> are active
            mechanics: GMs raise the stakes when they come into play, and completing Goals unlocks{' '}
            {isStormlight
              ? 'Radiant Ideals, Surgebinding, Shards, allies, and custom Fabrials!'
              : 'full Metallic Arts, rare allies, hideouts, and signature gear!'}
          </p>
        </div>
      </div>

      {/* Purpose & Obstacle */}
      <div className="grid-2">
        <section className="panel stack-sm">
          <label className="field-label" htmlFor="char-purpose">
            Purpose (What Drives Your Hero?)
          </label>
          <textarea
            id="char-purpose"
            className="textarea"
            placeholder="Why did you leave safety behind for adventure, justice, or discovery?"
            value={character.purpose}
            onChange={(e) => onChange({ ...character, purpose: e.target.value })}
          />
          <div className="flex-row" style={{ gap: '0.3rem' }}>
            {purposePrompts.map((p) => (
              <button
                key={p}
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '0.72rem', textAlign: 'left', whiteSpace: 'normal', minHeight: 28 }}
                onClick={() => onChange({ ...character, purpose: p })}
              >
                + {p.slice(0, 46)}…
              </button>
            ))}
          </div>
        </section>

        <section className="panel stack-sm">
          <label className="field-label" htmlFor="char-obstacle">
            Obstacle (What Flaw Holds You Back?)
          </label>
          <textarea
            id="char-obstacle"
            className="textarea"
            placeholder="What fear, secret, bad habit, or wound complicates your path?"
            value={character.obstacle}
            onChange={(e) => onChange({ ...character, obstacle: e.target.value })}
          />
          <div className="flex-row" style={{ gap: '0.3rem' }}>
            {obstaclePrompts.map((o) => (
              <button
                key={o}
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '0.72rem', textAlign: 'left', whiteSpace: 'normal', minHeight: 28 }}
                onClick={() => onChange({ ...character, obstacle: o })}
              >
                + {o.slice(0, 46)}…
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Active Goals */}
      <section className="panel stack-md">
        <div className="flex-row">
          <Target size={18} className="text-brass" />
          <h2 style={{ fontSize: '1.08rem' }}>Active Goals &amp; Milestones</h2>
        </div>

        <div className="stack-xs">
          {character.goals.map((g) => (
            <div key={g.id} className="panel-recessed flex-between">
              <div className="stack-xs">
                <div className="flex-row">
                  <strong className="text-sm">{g.title}</strong>
                  <span className={`tag ${g.completed ? 'tag-success' : 'tag-brass'}`}>
                    {g.completed ? (
                      <>
                        <CheckCircle2 size={11} /> Completed
                      </>
                    ) : (
                      `${g.stepsCompleted}/${g.stepsTotal} steps`
                    )}
                  </span>
                  <span className="tag">{g.type}</span>
                </div>
                {g.reward && <span className="text-xs text-secondary">Reward: {g.reward}</span>}
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() =>
                  onChange({
                    ...character,
                    goals: character.goals.filter((x) => x.id !== g.id),
                  })
                }
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>

        <div className="grid-2">
          <input
            className="input"
            placeholder="Add a personal goal (e.g., Infiltrate Keep Venture, Find my Sister)"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
          />
          <div className="flex-row">
            <input
              className="input"
              style={{ flex: 1 }}
              placeholder="Potential reward (e.g., Crew Hideout, Rare Revolver)"
              value={newGoalReward}
              onChange={(e) => setNewGoalReward(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={addGoal}
              disabled={!newGoalTitle.trim()}
            >
              <Plus size={14} /> Add Goal
            </button>
          </div>
        </div>
      </section>

      {/* Appearance, Personality, Connections & Backstory */}
      <section className="panel stack-md">
        <h2 style={{ fontSize: '1.08rem' }}>Appearance, Crew Connections &amp; Backstory</h2>
        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="char-appearance">
              Appearance
            </label>
            <textarea
              id="char-appearance"
              className="textarea"
              placeholder="Mistcloak tassels, scarred knuckles, crisp Elendel trench coat, metalmind rings..."
              value={character.appearance}
              onChange={(e) => onChange({ ...character, appearance: e.target.value })}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="char-personality">
              Personality &amp; Quirks
            </label>
            <textarea
              id="char-personality"
              className="textarea"
              placeholder="Calm under fire, collects strange hats, quotes Terris proverbs..."
              value={character.personality}
              onChange={(e) => onChange({ ...character, personality: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="field-label" htmlFor="char-connections">
            Connections (Party Members, Crew, Patron, or Rival)
          </label>
          <input
            id="char-connections"
            className="input"
            placeholder="e.g., Owes a favor to a Ghostblood contact; childhood friend of the party’s Scholar"
            value={character.connections}
            onChange={(e) => onChange({ ...character, connections: e.target.value })}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="char-backstory">
            Short Backstory
          </label>
          <textarea
            id="char-backstory"
            className="textarea"
            style={{ minHeight: 110 }}
            placeholder="Where did your journey on Scadrial begin, and what brought you to this crew?"
            value={character.backstory}
            onChange={(e) => onChange({ ...character, backstory: e.target.value })}
          />
        </div>
      </section>
    </div>
  );
}
