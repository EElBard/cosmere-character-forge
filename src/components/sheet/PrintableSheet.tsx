'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import type { Character, AttributeKey, Realm } from '@/rules/core/types';
import {
  computeDerivedStats,
  getSkillModifier,
  KANDRA_BLESSINGS,
  SINGER_FORMS,
} from '@/rules/core/rules';
import { INVESTED_SKILLS, SKILLS_BY_REALM, SURGE_SKILLS } from '@/rules/core/skills';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import { RADIANT_ORDERS_MAP, SURGES_MAP } from '@/rules/settings/stormlight';
import {
  getAncestryName,
  getEraLabel,
  getSetting,
  getStartingPathLabel,
  getTalentById,
  getUnlockedSurgesForCharacter,
} from '@/rules/settings/registry';
import { downloadCharacterPdf } from '@/lib/pdfExport';

const PRINT_REALMS: {
  realm: Realm;
  title: string;
  leftAttr: AttributeKey;
  leftLabel: string;
  rightAttr: AttributeKey;
  rightLabel: string;
  defLabel: string;
}[] = [
  {
    realm: 'physical',
    title: 'Physical',
    leftAttr: 'strength',
    leftLabel: 'STR',
    rightAttr: 'speed',
    rightLabel: 'SPD',
    defLabel: 'Phys Def',
  },
  {
    realm: 'cognitive',
    title: 'Cognitive',
    leftAttr: 'intellect',
    leftLabel: 'INT',
    rightAttr: 'willpower',
    rightLabel: 'WIL',
    defLabel: 'Cog Def',
  },
  {
    realm: 'spiritual',
    title: 'Spiritual',
    leftAttr: 'awareness',
    leftLabel: 'AWA',
    rightAttr: 'presence',
    rightLabel: 'PRE',
    defLabel: 'Spir Def',
  },
];

export function PrintableSheet({ character }: { character: Character }) {
  const stats = computeDerivedStats(character);
  const isStormlight = character.settingId === 'stormlight';
  const setting = getSetting(character.settingId);
  const ancestryName = getAncestryName(character);
  const pathDisplay = getStartingPathLabel(character);
  const eraLabel = getEraLabel(character);
  const unlockedSurges = getUnlockedSurgesForCharacter(character);
  const radiantOrder = character.radiantOrderId
    ? RADIANT_ORDERS_MAP[character.radiantOrderId]
    : null;
  const activeSingerForm =
    character.ancestryId === 'singer' && character.singerForm
      ? SINGER_FORMS[character.singerForm]
      : null;
  const ideal = character.radiantIdeal ?? 0;
  const hasShardblade = Boolean(character.shardblade?.owned || ideal >= 3);
  const hasShardplate = Boolean(character.shardplate?.owned || ideal >= 4);
  const fabrials = character.fabrials ?? [];

  const shardbladeWeaponSkill =
    getSkillModifier(character, 'heavy_weaponry', stats).total >=
    getSkillModifier(character, 'light_weaponry', stats).total
      ? 'heavy_weaponry'
      : 'light_weaponry';
  const hasShardbladeInWeapons = character.weapons.some((w) =>
    w.name.toLowerCase().includes('shardblade')
  );

  return (
    <div style={{ paddingBottom: '3rem' }}>
      {/* Print Action Bar (Hidden when printing) */}
      <div
        className="container no-print flex-between"
        style={{ paddingBlock: '1rem 0.25rem' }}
      >
        <Link href={`/character/${character.id}`} className="btn btn-sm">
          <ArrowLeft size={14} /> Back to Play Sheet
        </Link>
        <div className="flex-row">
          <button
            type="button"
            id="btn-print-download-pdf"
            className="btn btn-sm"
            onClick={() => downloadCharacterPdf(character)}
          >
            <Download size={14} /> Download Direct .PDF
          </button>
          <button
            type="button"
            id="btn-window-print"
            className="btn btn-primary btn-sm"
            onClick={() => window.print()}
          >
            <Printer size={14} /> Print / Save as PDF
          </button>
        </div>
      </div>

      {/* 2-Page Print Sheet */}
      <div className="print-sheet-wrapper">
        {/* ================= PAGE 1: CORE STATS, SKILLS & COMBAT ================= */}
        <article className="print-page">
          <header className="print-banner">
            <div>
              <h1 style={{ fontSize: '1.5rem', color: '#16181f' }}>
                {character.name || (isStormlight ? 'Unnamed Rosharan Hero' : 'Unnamed Scadrian Hero')}
              </h1>
              <p style={{ fontSize: '0.8rem', color: '#4c515c', marginTop: 2 }}>
                Level {character.level} (Tier {stats.tier}) • {ancestryName} • {pathDisplay} •{' '}
                {eraLabel}
              </p>
              {(character.concept || character.playerName) && (
                <p style={{ fontSize: '0.74rem', color: '#5f6470', marginTop: 2 }}>
                  {[
                    character.concept ? `Concept: ${character.concept}` : null,
                    character.playerName ? `Player: ${character.playerName}` : null,
                    character.pronouns ? `(${character.pronouns})` : null,
                  ]
                    .filter(Boolean)
                    .join('  |  ')}
                </p>
              )}
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.72rem', color: '#6b4c1c' }}>
              <strong style={{ display: 'block', letterSpacing: '0.08em' }}>COSMERE RPG</strong>
              <span>{isStormlight ? 'STORMLIGHT • ROSHAR' : 'MISTBORN • SCADRIAL'}</span>
            </div>
          </header>

          {/* Vitals & Derived Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
              gap: '0.45rem',
            }}
          >
            {[
              { label: 'Max Health', val: `${stats.maxHealth}`, sub: 'Cur: ____' },
              { label: 'Max Focus', val: `${stats.maxFocus}`, sub: 'Cur: ____' },
              {
                label: 'Investiture',
                val: stats.hasInvestiture ? `${stats.maxInvestiture}` : '—',
                sub: stats.hasInvestiture
                  ? 'Cur: ____'
                  : isStormlight
                  ? 'Non-Invested'
                  : 'Non-Metalborn',
              },
              {
                label: 'Deflect',
                val: `${stats.deflect}`,
                sub: hasShardplate && character.shardplate?.equipped ? 'Shardplate' : 'Armor/Body',
              },
              {
                label: 'Movement',
                val: `${stats.movementRate} ft.`,
                sub: `Senses ${stats.sensesRange}`,
              },
              {
                label: 'Recovery',
                val: stats.recoveryDie,
                sub: `Carry ${stats.carryingCapacity}`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="print-box"
                style={{ padding: '0.35rem 0.45rem', textAlign: 'center', background: '#faf8f3' }}
              >
                <div
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#5f6470',
                  }}
                >
                  {item.label}
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: '1.08rem', fontWeight: 700, color: '#16181f' }}
                >
                  {item.val}
                </div>
                <div style={{ fontSize: '0.62rem', color: '#6c727f' }}>{item.sub}</div>
              </div>
            ))}
          </div>

          {/* 3-Realm Attributes, Defenses & Skills */}
          <div className="print-grid-3">
            {PRINT_REALMS.map((r) => {
              const defVal =
                r.realm === 'physical'
                  ? stats.physicalDefense
                  : r.realm === 'cognitive'
                  ? stats.cognitiveDefense
                  : stats.spiritualDefense;
              const skills = [...SKILLS_BY_REALM[r.realm]];
              if (r.realm === 'cognitive') {
                if (character.allomanticMetals.length > 0 || (character.skills.allomancy ?? 0) > 0) {
                  skills.push(INVESTED_SKILLS.allomancy);
                }
                if (character.feruchemicalMetals.length > 0 || (character.skills.feruchemy ?? 0) > 0) {
                  skills.push(INVESTED_SKILLS.feruchemy);
                }
              }
              for (const sId of unlockedSurges) {
                const surgeSkill = SURGE_SKILLS[sId];
                if (
                  surgeSkill &&
                  surgeSkill.realm === r.realm &&
                  !skills.some((s) => s.id === surgeSkill.id)
                ) {
                  skills.push(surgeSkill);
                }
              }

              return (
                <div key={r.realm} className="print-box">
                  <div className="print-box-header">{r.title} Realm</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1.15fr 1fr',
                      borderBottom: '1px solid #c4bbaa',
                      textAlign: 'center',
                      background: '#faf8f3',
                    }}
                  >
                    <div style={{ padding: '0.35rem' }}>
                      <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#5f6470' }}>
                        {r.leftLabel}
                      </div>
                      <div className="font-mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                        {stats.effectiveAttributes[r.leftAttr]}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: '0.35rem',
                        borderInline: '1px solid #c4bbaa',
                        background: '#f2eadb',
                      }}
                    >
                      <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#7a4d12' }}>
                        {r.defLabel}
                      </div>
                      <div
                        className="font-mono"
                        style={{ fontSize: '1.1rem', fontWeight: 700, color: '#7a4d12' }}
                      >
                        {defVal}
                      </div>
                    </div>
                    <div style={{ padding: '0.35rem' }}>
                      <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#5f6470' }}>
                        {r.rightLabel}
                      </div>
                      <div className="font-mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                        {stats.effectiveAttributes[r.rightAttr]}
                      </div>
                    </div>
                  </div>
                  <div className="print-box-body">
                    {skills.map((sk) => {
                      const mod = getSkillModifier(character, sk.id, stats);
                      return (
                        <div key={sk.id} className="print-skill-row">
                          <span>
                            <strong style={sk.isInvested ? { color: '#7a4d12' } : undefined}>
                              {sk.name}
                            </strong>{' '}
                            <span style={{ color: '#6b7280', fontSize: '0.68rem' }}>
                              ({sk.attributeShort}) {'●'.repeat(mod.rank)}
                              {'○'.repeat(Math.max(0, 5 - mod.rank))}
                            </span>
                          </span>
                          <span className="font-mono" style={{ fontWeight: 700 }}>
                            {mod.total >= 0 ? `+${mod.total}` : mod.total}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Weapons & Expertises */}
          <div className="print-grid-2">
            <div className="print-box">
              <div className="print-box-header">Weapons &amp; Attacks</div>
              <div className="print-box-body">
                {hasShardblade && !hasShardbladeInWeapons && (
                  <div className="print-skill-row">
                    <div>
                      <strong>
                        {character.shardblade?.type === 'radiant' || ideal >= 3
                          ? `Radiant Shardblade (${character.shardblade?.form ?? 'Longsword'})`
                          : 'Deadeye Shardblade'}
                      </strong>{' '}
                      (Melee)
                      <div style={{ fontSize: '0.68rem', color: '#5f6470' }}>
                        Ignores non-Shard deflect • Spirit damage
                      </div>
                    </div>
                    <span className="font-mono" style={{ fontWeight: 700 }}>
                      +{getSkillModifier(character, shardbladeWeaponSkill, stats).total} | 2d8 spirit
                    </span>
                  </div>
                )}
                {character.weapons.map((w) => {
                  const mod = getSkillModifier(character, w.skill, stats).total;
                  return (
                    <div key={w.id} className="print-skill-row">
                      <div>
                        <strong>{w.name}</strong> ({w.range})
                        {w.traits.length > 0 && (
                          <div style={{ fontSize: '0.68rem', color: '#5f6470' }}>
                            {w.traits.join(', ')}
                          </div>
                        )}
                      </div>
                      <span className="font-mono" style={{ fontWeight: 700 }}>
                        +{mod} | {w.damageDie} {w.damageType}
                      </span>
                    </div>
                  );
                })}
                <div className="print-skill-row">
                  <span>
                    <strong>Unarmed Strike</strong> (Melee)
                  </span>
                  <span className="font-mono" style={{ fontWeight: 700 }}>
                    +{getSkillModifier(character, 'athletics', stats).total} | {stats.unarmedDamage}
                  </span>
                </div>
              </div>
            </div>

            <div className="print-box">
              <div className="print-box-header">Expertises &amp; Ancestry Traits</div>
              <div className="print-box-body">
                <p>
                  <strong>Cultures:</strong>{' '}
                  {character.culturalExpertises.length > 0
                    ? character.culturalExpertises.join(', ')
                    : '—'}
                </p>
                <p style={{ marginTop: 4 }}>
                  <strong>Other Expertises:</strong>{' '}
                  {character.expertises.length > 0
                    ? character.expertises.map((e) => `${e.name} (${e.category})`).join(', ')
                    : '—'}
                </p>
                {character.ancestryId === 'kandra' && character.kandraBlessing && (
                  <p style={{ marginTop: 4 }}>
                    <strong>{KANDRA_BLESSINGS[character.kandraBlessing].name}:</strong>{' '}
                    {KANDRA_BLESSINGS[character.kandraBlessing].shortBenefit}
                  </p>
                )}
                {activeSingerForm && (
                  <p style={{ marginTop: 4 }}>
                    <strong>Active Singer Form ({activeSingerForm.name}):</strong>{' '}
                    {activeSingerForm.shortBenefit}
                  </p>
                )}
                {radiantOrder && (
                  <p style={{ marginTop: 4 }}>
                    <strong>Radiant Bond:</strong>{' '}
                    {radiantOrder.name.replace(' (GM-Approved)', '')} (Ideal {ideal}) — Spren:{' '}
                    {character.sprenName
                      ? `${character.sprenName} (${character.sprenType || radiantOrder.sprenType})`
                      : radiantOrder.sprenType}
                    {character.enlightenedSpren ? ' [Enlightened]' : ''}
                  </p>
                )}
                <p style={{ marginTop: 4, fontSize: '0.7rem', color: '#5f6470' }}>
                  <strong>Plot Die:</strong> 1 = Complication (+2) • 2 = Complication (+4) • 3–4 =
                  Blank • 5–6 = Opportunity (O)
                </p>
              </div>
            </div>
          </div>

          {/* Talents Summary */}
          <div className="print-box">
            <div className="print-box-header">Talents ({character.talents.length})</div>
            <div className="print-box-body print-grid-2" style={{ gap: '0.45rem' }}>
              {character.talents.map((id) => {
                const t = getTalentById(id, character.settingId);
                if (!t) return null;
                return (
                  <div key={id} style={{ fontSize: '0.72rem' }}>
                    <strong>{t.name}</strong>{' '}
                    <span style={{ color: '#7a4d12' }}>[{t.treeName}]</span> — {t.summary}
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        {/* ================= PAGE 2: POWERS, GEAR & STORY ================= */}
        <article className="print-page print-page-break">
          <div className="print-banner" style={{ padding: '0.45rem 0.75rem' }}>
            <strong style={{ fontSize: '1rem' }}>
              {character.name || (isStormlight ? 'Unnamed Rosharan Hero' : 'Unnamed Scadrian Hero')}{' '}
              — {isStormlight ? 'Surges, Shards, Gear & Story' : 'Metallic Arts, Gear & Story'}
            </strong>
            <span className="font-mono" style={{ fontSize: '0.76rem', color: '#5f6470' }}>
              Page 2 • Level {character.level}
            </span>
          </div>

          {/* Knights Radiant & Surges */}
          {(radiantOrder || unlockedSurges.length > 0) && (
            <div className="print-box">
              <div className="print-box-header">
                Knights Radiant — {radiantOrder?.name.replace(' (GM-Approved)', '') ?? 'Surgebinder'}{' '}
                (Ideal {ideal}) • Infused Spheres: {character.live.infusedSpheres ?? 0} [□ □ □ □ □]
              </div>
              <div className="print-box-body stack-xs">
                <div style={{ fontSize: '0.72rem', color: '#4c515c' }}>
                  <strong>Spren:</strong>{' '}
                  {character.sprenName
                    ? `${character.sprenName} (${character.sprenType || radiantOrder?.sprenType || 'Radiant Spren'})`
                    : radiantOrder?.sprenType ?? 'Bonded Spren'}
                  {character.enlightenedSpren ? ' • Enlightened by Sja-anat' : ''} •{' '}
                  <strong>Breathe Stormlight (▶):</strong> Drain 1 sphere to refill Investiture •{' '}
                  <strong>Regenerate (▶, 1 Inv):</strong> Heal 1d6 + WIL HP
                </div>
                <div className="print-grid-2" style={{ gap: '0.45rem', marginTop: 4 }}>
                  {unlockedSurges.map((sId) => {
                    const s = SURGES_MAP[sId];
                    const sk = SURGE_SKILLS[sId];
                    if (!s || !sk) return null;
                    const mod = getSkillModifier(character, sId, stats).total;
                    return (
                      <div
                        key={sId}
                        style={{
                          fontSize: '0.73rem',
                          borderBottom: '1px solid #ece7dc',
                          paddingBottom: 4,
                        }}
                      >
                        <strong>
                          {s.name} ({sk.attributeShort})
                        </strong>{' '}
                        <span className="font-mono" style={{ color: '#7a4d12', fontWeight: 700 }}>
                          {mod >= 0 ? `+${mod}` : mod}
                        </span>{' '}
                        — {s.tagline}
                        <div style={{ color: '#4c515c' }}>{s.basicAction}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Singer Forms */}
          {character.ancestryId === 'singer' && (
            <div className="print-box">
              <div className="print-box-header">
                Singer Forms — Active: {activeSingerForm?.name ?? 'Dullform'}
              </div>
              <div className="print-box-body" style={{ fontSize: '0.73rem' }}>
                <p>
                  <strong>Known Forms:</strong>{' '}
                  {(character.knownSingerForms ?? ['dullform', 'mateform', 'workform'])
                    .map((fId) => SINGER_FORMS[fId]?.name ?? fId)
                    .join(', ')}
                </p>
                {activeSingerForm && (
                  <p style={{ marginTop: 3, color: '#4c515c' }}>
                    <strong>Active Trait:</strong> {activeSingerForm.shortBenefit}
                    {activeSingerForm.carapaceDeflect > 0
                      ? ` • Carapace Deflect ${activeSingerForm.carapaceDeflect} (does not stack with armor)`
                      : ''}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Shardblade, Shardplate & Fabrials */}
          {(hasShardblade || hasShardplate || fabrials.length > 0) && (
            <div className="print-box">
              <div className="print-box-header">Shardgear &amp; Fabrials</div>
              <div className="print-box-body print-grid-2" style={{ gap: '0.45rem', fontSize: '0.73rem' }}>
                {hasShardblade && (
                  <div>
                    <strong>
                      {character.shardblade?.type === 'radiant' || ideal >= 3
                        ? 'Living Radiant Shardblade'
                        : 'Deadeye Shardblade'}
                    </strong>{' '}
                    ({character.shardblade?.form ?? 'Longsword'})
                    <div style={{ color: '#4c515c' }}>
                      2d8 spirit damage; ignores non-Shard deflect.{' '}
                      {character.shardblade?.type === 'radiant' || ideal >= 3
                        ? 'Summon/morph as a Free Action.'
                        : 'Requires 10 heartbeats to summon.'}
                    </div>
                  </div>
                )}
                {hasShardplate && (
                  <div>
                    <strong>
                      {character.shardplate?.type === 'radiant' || ideal >= 4
                        ? 'Living Radiant Shardplate'
                        : 'Deadeye Shardplate'}
                    </strong>{' '}
                    — Charges: ○ ○ ○ ○
                    <div style={{ color: '#4c515c' }}>
                      Deflect 5, +2 Strength, +2 Speed while worn. Spend charges to reinforce blows
                      or absorb catastrophic hits.
                    </div>
                  </div>
                )}
                {fabrials.map((fab) => (
                  <div key={fab.id}>
                    <strong>{fab.name}</strong> ({fab.fabrialType} • Charges:{' '}
                    {'○'.repeat(Math.max(1, fab.maxCharges))})
                    <div style={{ color: '#4c515c' }}>{fab.effect}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Allomancy */}
          {character.allomanticMetals.length > 0 && (
            <div className="print-box">
              <div className="print-box-header">
                Allomancy — Burn Metals (Skill +{getSkillModifier(character, 'allomancy', stats).total} • Range {stats.metallicArtRange} ft.)
              </div>
              <div className="print-box-body print-grid-2" style={{ gap: '0.45rem' }}>
                {character.allomanticMetals.map((mId) => {
                  const m = METALS_MAP[mId];
                  const unlocked =
                    character.allomanticUnlockedMetals.includes(mId) || mId === 'atium';
                  return (
                    <div key={mId} style={{ fontSize: '0.73rem', borderBottom: '1px solid #ece7dc', paddingBottom: 4 }}>
                      <strong>
                        {m.name} ({m.mistingName})
                      </strong>{' '}
                      [{unlocked ? 'Full' : 'Nascent'}] — Vials: □ □ □ □
                      <div style={{ color: '#4c515c' }}>
                        {unlocked ? m.allomancyBurn : m.allomancyNascent}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Feruchemy */}
          {character.feruchemicalMetals.length > 0 && (
            <div className="print-box">
              <div className="print-box-header">
                Feruchemy — Metalminds (Skill +{getSkillModifier(character, 'feruchemy', stats).total})
              </div>
              <div className="print-box-body print-grid-2" style={{ gap: '0.45rem' }}>
                {character.feruchemicalMetals.map((mId) => {
                  const m = METALS_MAP[mId];
                  return (
                    <div key={mId} style={{ fontSize: '0.73rem', borderBottom: '1px solid #ece7dc', paddingBottom: 4 }}>
                      <strong>
                        {m.name} ({m.ferringName} — {m.feruchemyTrait})
                      </strong>{' '}
                      Charges: ○ ○ ○ ○ ○
                      <div style={{ color: '#4c515c' }}>
                        <strong>Store:</strong> {m.feruchemyStore} • <strong>Tap:</strong>{' '}
                        {m.feruchemyTap}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Armor, Inventory & Currency */}
          <div className="print-grid-2">
            <div className="print-box">
              <div className="print-box-header">Armor &amp; Equipment</div>
              <div className="print-box-body">
                <p>
                  <strong>Currency:</strong> {character.currency.primary} {setting.currencyPrimary},{' '}
                  {character.currency.secondary} {setting.currencySecondary}
                </p>
                {character.armor.length > 0 && (
                  <p style={{ marginTop: 4 }}>
                    <strong>Armor:</strong>{' '}
                    {character.armor.map((a) => `${a.name} (Deflect +${a.deflect})`).join(', ')}
                  </p>
                )}
                <ul style={{ margin: '0.35rem 0 0 1.1rem', padding: 0 }}>
                  {character.items.map((it) => (
                    <li key={it.id}>
                      {it.name} ×{it.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="print-box">
              <div className="print-box-header">Purpose, Obstacle &amp; Goals</div>
              <div className="print-box-body">
                <p>
                  <strong>Purpose:</strong> {character.purpose || '—'}
                </p>
                <p style={{ marginTop: 4 }}>
                  <strong>Obstacle:</strong> {character.obstacle || '—'}
                </p>
                {character.goals.map((g) => (
                  <div key={g.id} style={{ marginTop: 6, borderTop: '1px solid #ece7dc', paddingTop: 4 }}>
                    <strong>{g.title}</strong> ({'●'.repeat(g.stepsCompleted)}
                    {'○'.repeat(Math.max(0, g.stepsTotal - g.stepsCompleted))})
                    <div style={{ fontSize: '0.7rem', color: '#4c515c' }}>{g.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Character Profile & Session Notes */}
          <div className="print-box">
            <div className="print-box-header">Background, Appearance &amp; Campaign Notes</div>
            <div className="print-box-body print-grid-2" style={{ minHeight: 150 }}>
              <div>
                <p>
                  <strong>Appearance:</strong> {character.appearance || '—'}
                </p>
                <p style={{ marginTop: 6 }}>
                  <strong>Personality:</strong> {character.personality || '—'}
                </p>
                <p style={{ marginTop: 6 }}>
                  <strong>Connections:</strong> {character.connections || '—'}
                </p>
              </div>
              <div>
                <p>
                  <strong>Backstory:</strong> {character.backstory || '—'}
                </p>
                <p style={{ marginTop: 6 }}>
                  <strong>Session Notes:</strong> {character.sessionNotes || '—'}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
