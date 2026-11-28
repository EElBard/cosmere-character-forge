'use client';

import React from 'react';
import {
  CheckCircle2,
  Dices,
  Download,
  Flame,
  Play,
  Share2,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import type { Character } from '@/rules/core/types';
import { computeDerivedStats, getSkillModifier, SINGER_FORMS } from '@/rules/core/rules';
import { ALL_SKILLS_MAP, SURGE_SKILLS } from '@/rules/core/skills';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import { RADIANT_ORDERS_MAP, SURGES_MAP } from '@/rules/settings/stormlight';
import {
  getAncestryName,
  getTalentById,
  getUnlockedSurgesForCharacter,
} from '@/rules/settings/registry';
import { useAppUi } from '@/components/providers/ThemeContext';
import { rollCosmereTest } from '@/lib/dice';
import { downloadCharacterPdf } from '@/lib/pdfExport';

export function StepKnowYourCharacter({
  character,
  onFinishAndPlay,
  onShare,
}: {
  character: Character;
  onFinishAndPlay: () => void;
  onShare: () => void;
}) {
  const { pushRoll } = useAppUi();
  const stats = computeDerivedStats(character);
  const isStormlight = character.settingId === 'stormlight';
  const ancestryName = getAncestryName(character);
  const unlockedSurges = getUnlockedSurgesForCharacter(character);

  // Compute top 5 strongest skills dynamically for this exact character!
  const rankedSkills = Object.keys(ALL_SKILLS_MAP)
    .filter((id) => {
      if (id === 'allomancy') return character.allomanticMetals.length > 0 || (character.skills.allomancy ?? 0) > 0;
      if (id === 'feruchemy') return character.feruchemicalMetals.length > 0 || (character.skills.feruchemy ?? 0) > 0;
      if (id in SURGE_SKILLS) return unlockedSurges.includes(id as never) || (character.skills[id] ?? 0) > 0;
      return true;
    })
    .map((id) => ({
      def: ALL_SKILLS_MAP[id],
      mod: getSkillModifier(character, id, stats),
    }))
    .sort((a, b) => b.mod.total - a.mod.total)
    .slice(0, 5);

  const primaryWeapon = character.weapons[0];
  const primaryWeaponMod = primaryWeapon
    ? getSkillModifier(character, primaryWeapon.skill, stats).total
    : getSkillModifier(character, 'athletics', stats).total;

  return (
    <div className="stack-lg">
      {/* Celebratory Graduation Header */}
      <div
        className="panel stack-md"
        style={{
          borderColor: 'var(--border-accent)',
          background:
            'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-elevated) 100%)',
        }}
      >
        <div className="flex-between">
          <div className="stack-xs">
            <span className="tag tag-brass">
              <CheckCircle2 size={12} /> Character Ready • Personalized Playbook
            </span>
            <h2 style={{ fontSize: '1.55rem' }}>
              Meet {character.name || (isStormlight ? 'Your Rosharan Hero' : 'Your Scadrian Hero')}
            </h2>
            <p className="text-sm text-secondary">
              Level {character.level} {ancestryName} ({stats.tierName}) — Everything below is
              written specifically for <strong>your</strong> build so you can sit down at the table
              with total confidence.
            </p>
          </div>
        </div>

        <div className="flex-row" style={{ gap: '0.6rem' }}>
          <button
            type="button"
            id="btn-finish-launch-sheet"
            className="btn btn-primary btn-lg"
            onClick={onFinishAndPlay}
          >
            <Play size={17} /> Save &amp; Open Live Play Sheet
          </button>
          <button
            type="button"
            id="btn-finish-pdf"
            className="btn btn-lg"
            onClick={() => downloadCharacterPdf(character)}
          >
            <Download size={16} /> Download Printable PDF
          </button>
          <button
            type="button"
            id="btn-finish-share"
            className="btn btn-lg"
            onClick={onShare}
          >
            <Share2 size={16} /> Share Link with Friends
          </button>
        </div>
      </div>

      {/* 1. How Your Dice & Best Skills Work (Interactive Practice Rolls!) */}
      <section className="panel stack-md">
        <div className="flex-row">
          <Dices size={18} className="text-brass" />
          <h3 style={{ fontSize: '1.1rem' }}>1. Your Strongest Skills (Try Rolling Right Now!)</h3>
        </div>
        <p className="text-sm text-secondary">
          Whenever the GM asks for a test, you roll <strong>1d20 + Skill Modifier</strong> to beat a
          Difficulty Class (typically <strong>DC 15</strong> for a heroic challenge). Click any of
          your top skills below to practice a live roll with the <strong>Plot Die</strong>!
        </p>

        <div className="grid-2">
          {rankedSkills.map(({ def, mod }) => (
            <button
              key={def.id}
              type="button"
              className="selectable-card flex-between"
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onClick={() =>
                pushRoll(
                  rollCosmereTest({
                    label: `${def.name} Test`,
                    subtitle: `Practice roll (${def.attributeShort} + Rank ${mod.rank})`,
                    modifier: mod.total,
                    raiseStakes: true,
                  })
                )
              }
            >
              <div className="stack-xs">
                <strong>{def.name}</strong>
                <span className="text-xs text-muted">{def.shortDesc}</span>
              </div>
              <div className="flex-row" style={{ flexShrink: 0 }}>
                <span
                  className="font-mono text-brass"
                  style={{ fontSize: '1.15rem', fontWeight: 700 }}
                >
                  +{mod.total}
                </span>
                <Dices size={15} className="text-muted" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Your Exact Turn in Combat */}
      <section className="panel stack-md">
        <div className="flex-row">
          <Swords size={18} className="text-brass" />
          <h3 style={{ fontSize: '1.1rem' }}>2. How Your Turn Works in Combat</h3>
        </div>
        <p className="text-sm text-secondary">
          No rolling for initiative! At the start of every round, simply choose whether you take a{' '}
          <strong>Fast Turn (2 Actions — go BEFORE enemies)</strong> or a{' '}
          <strong>Slow Turn (3 Actions — go AFTER fast enemies)</strong>. You also get{' '}
          <strong>1 Reaction</strong> every round (like spending 1 Focus to <em>Dodge</em>).
        </p>

        <div className="grid-2">
          <div className="panel-recessed stack-xs">
            <strong className="text-brass text-sm">Example Fast Turn (2▶ — Strike First!)</strong>
            <ul style={{ margin: '0.25rem 0 0 1.1rem', padding: 0 }} className="text-xs text-secondary stack-xs">
              <li>
                <strong>Action 1 (▶):</strong>{' '}
                {character.allomanticMetals.length > 0
                  ? `Burn ${METALS_MAP[character.allomanticMetals[0]].name} (${METALS_MAP[character.allomanticMetals[0]].mistingName}) or Move up to ${stats.movementRate} ft.`
                  : `Move up to ${stats.movementRate} ft. into position or use Gain Advantage.`}
              </li>
              <li>
                <strong>Action 2 (▶):</strong>{' '}
                {primaryWeapon
                  ? `Strike with ${primaryWeapon.name} (+${primaryWeaponMod} vs Physical Defense, dealing ${primaryWeapon.damageDie} + ${primaryWeaponMod} ${primaryWeapon.damageType}!).`
                  : `Unarmed Strike (+${primaryWeaponMod} vs Physical Defense, dealing ${stats.unarmedDamage}).`}
              </li>
              <li>
                <strong>If You Miss:</strong> Spend <strong>1 Focus</strong> to <strong>Graze</strong>{' '}
                and still deal your weapon’s damage die!
              </li>
            </ul>
          </div>

          <div className="panel-recessed stack-xs">
            <strong className="text-brass text-sm">Example Slow Turn (3▶ — Big Combo Turn!)</strong>
            <ul style={{ margin: '0.25rem 0 0 1.1rem', padding: 0 }} className="text-xs text-secondary stack-xs">
              <li>
                <strong>Action 1 (▶):</strong>{' '}
                {character.allomanticMetals.length > 0
                  ? 'Drink a Metal Vial (refills Investiture!) or use a Key Path Talent.'
                  : character.feruchemicalMetals.length > 0
                  ? `Tap your ${METALS_MAP[character.feruchemicalMetals[0]].name} Metalmind for a massive surge!`
                  : 'Use Gain Advantage (describe a clever trick to earn an Advantage die!).'}
              </li>
              <li>
                <strong>Action 2 (▶):</strong> Strike with{' '}
                {primaryWeapon ? primaryWeapon.name : 'Unarmed Attack'} (roll d20 + Damage Die at
                the same time!).
              </li>
              <li>
                <strong>Action 3 (▶):</strong> Brace behind cover (imposes Disadvantage on incoming
                attacks!) or reposition {stats.movementRate} ft.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Your Metallic Arts / Surgebinding / Ancestry Powers Explained */}
      {(character.allomanticMetals.length > 0 ||
        character.feruchemicalMetals.length > 0 ||
        character.ancestryId === 'kandra' ||
        character.ancestryId === 'singer' ||
        Boolean(character.radiantOrderId)) && (
        <section className="panel stack-md">
          <div className="flex-row">
            <Flame size={18} className="text-brass" />
            <h3 style={{ fontSize: '1.1rem' }}>3. Your Supernatural Powers Cheat Sheet</h3>
          </div>

          {character.radiantOrderId && RADIANT_ORDERS_MAP[character.radiantOrderId] && (
            <div className="stack-xs">
              <strong className="text-sm text-brass">
                {RADIANT_ORDERS_MAP[character.radiantOrderId].name.replace(' (GM-Approved)', '')}{' '}
                — Ideal {character.radiantIdeal ?? 0} • Investiture Pool: {stats.maxInvestiture}
              </strong>
              <p className="text-xs text-secondary">
                Use <strong>Breathe Stormlight (▶)</strong> from your infused spheres to refill
                Investiture, spend 1 Investiture to channel your Order’s Surges or{' '}
                <strong>Regenerate (1d6 + WIL HP)</strong>, and swear higher Ideals to unlock your
                living Shardblade (3rd Ideal) and Shardplate (4th Ideal)!
              </p>
              <div className="grid-2">
                {unlockedSurges.map((sId) => {
                  const s = SURGES_MAP[sId];
                  if (!s) return null;
                  return (
                    <div key={sId} className="panel-recessed stack-xs">
                      <strong className="text-sm">
                        Surge of {s.name} ({s.attributeShort})
                      </strong>
                      <p className="text-xs text-secondary">{s.tagline}</p>
                      <p className="text-xs text-muted">{s.basicAction}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {character.ancestryId === 'singer' && character.singerForm && SINGER_FORMS[character.singerForm] && (
            <div className="panel-recessed stack-xs">
              <strong className="text-sm text-brass">
                Active Singer Form: {SINGER_FORMS[character.singerForm].name}
              </strong>
              <p className="text-xs text-secondary">
                {SINGER_FORMS[character.singerForm].shortBenefit} Switch Forms live on your play
                sheet whenever you bond a new spren during a Highstorm!
              </p>
            </div>
          )}

          {character.allomanticMetals.length > 0 && (
            <div className="stack-xs">
              <strong className="text-sm text-brass">
                Allomancy — Investiture Pool: {stats.maxInvestiture} (Max Spend per Burn:{' '}
                {stats.metallicArtLimit} • Range: {stats.metallicArtRange} ft.)
              </strong>
              <p className="text-xs text-secondary">
                Spend Investiture to Burn your metals; use <strong>Drink Vial (▶)</strong> when low
                to refill your pool!
              </p>
              <div className="grid-2">
                {character.allomanticMetals.slice(0, 6).map((mId) => {
                  const m = METALS_MAP[mId];
                  const unlocked = character.allomanticUnlockedMetals.includes(mId) || mId === 'atium';
                  return (
                    <div key={mId} className="panel-recessed stack-xs">
                      <div className="flex-between">
                        <strong className="text-sm">
                          {m.name} ({m.mistingName})
                        </strong>
                        <span className={`tag ${unlocked ? 'tag-success' : 'tag-brass'}`}>
                          {unlocked ? 'Full Power' : 'Nascent'}
                        </span>
                      </div>
                      <p className="text-xs text-secondary">
                        {unlocked ? m.allomancyBurn : m.allomancyNascent}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {character.feruchemicalMetals.length > 0 && (
            <div className="stack-xs">
              <strong className="text-sm text-brass">
                Feruchemy — Store in Downtime, Tap in Danger!
              </strong>
              <div className="grid-2">
                {character.feruchemicalMetals.slice(0, 6).map((mId) => {
                  const m = METALS_MAP[mId];
                  return (
                    <div key={mId} className="panel-recessed stack-xs">
                      <strong className="text-sm">
                        {m.name} ({m.ferringName} — {m.feruchemyTrait})
                      </strong>
                      <p className="text-xs text-secondary">
                        <strong>Store:</strong> {m.feruchemyStore}
                      </p>
                      <p className="text-xs text-brass">
                        <strong>Tap:</strong> {m.feruchemyTap}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {stats.isCompounderEligible && (
            <div className="teach-box">
              <Sparkles size={18} className="teach-box-icon" />
              <div className="text-sm">
                <strong>You Are Compounder-Eligible!</strong> Because both your Allomancy and
                Feruchemy share <strong>{METALS_MAP[stats.compoundMetals[0]].name}</strong>, taking
                the <em>Compounding</em> talent lets you burn your own charged metalmind for
                explosive multiplied power!
              </div>
            </div>
          )}
        </section>
      )}

      {/* 4. Your Defenses, Resources & Key Talents Plain-English Breakdown */}
      <section className="panel stack-md">
        <div className="flex-row">
          <Shield size={18} className="text-brass" />
          <h3 style={{ fontSize: '1.1rem' }}>4. Your Defenses &amp; Signature Talents</h3>
        </div>
        <div className="grid-3">
          <div className="panel-recessed stack-xs">
            <span className="tag tag-physical">Physical Defense: {stats.physicalDefense}</span>
            <p className="text-xs text-secondary">
              Enemies roll against <strong>{stats.physicalDefense}</strong> to hit you with weapons,
              arrows, or grapples. Your <strong>Deflect {stats.deflect}</strong> reduces incoming
              weapon damage directly!
            </p>
          </div>
          <div className="panel-recessed stack-xs">
            <span className="tag tag-cognitive">Cognitive Defense: {stats.cognitiveDefense}</span>
            <p className="text-xs text-secondary">
              Protects your mind from fear, intimidation, and mental tricks. Your{' '}
              <strong>Focus ({stats.maxFocus})</strong> fuels Dodges, Grazes, and Path maneuvers.
            </p>
          </div>
          <div className="panel-recessed stack-xs">
            <span className="tag tag-spiritual">Spiritual Defense: {stats.spiritualDefense}</span>
            <p className="text-xs text-secondary">
              Guards you from lies, persuasion, and social pressure. Your{' '}
              <strong>Recovery Die ({stats.recoveryDie})</strong> heals Health &amp; Focus on rests.
            </p>
          </div>
        </div>

        <div className="stack-xs">
          <strong className="text-sm">Your Active Talents ({character.talents.length})</strong>
          <div className="grid-2">
            {character.talents.map((tid) => {
              const t = getTalentById(tid, character.settingId);
              if (!t) return null;
              return (
                <div key={tid} className="panel-recessed stack-xs">
                  <div className="flex-between">
                    <strong className="text-sm">{t.name}</strong>
                    <span className="tag">{t.treeName}</span>
                  </div>
                  <p className="text-xs text-secondary">{t.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
