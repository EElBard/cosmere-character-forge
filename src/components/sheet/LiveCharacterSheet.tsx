'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowUpCircle,
  Backpack,
  BookOpen,
  Check,
  Coins,
  Copy,
  Dices,
  Download,
  Edit3,
  Flame,
  Heart,
  Moon,
  Plus,
  Printer,
  RefreshCw,
  ScrollText,
  Share2,
  Shield,
  Sparkles,
  Sun,
  Swords,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import type {
  ActiveCondition,
  AttributeKey,
  Character,
  CharacterInjury,
  CharacterWeapon,
  Realm,
} from '@/rules/core/types';
import {
  computeDerivedStats,
  getSkillModifier,
  KANDRA_BLESSINGS,
  SINGER_FORMS,
} from '@/rules/core/rules';
import {
  ALL_SKILLS_MAP,
  INVESTED_SKILLS,
  SKILLS_BY_REALM,
  SURGE_SKILLS,
} from '@/rules/core/skills';
import { COSMERE_CONDITIONS } from '@/rules/core/conditions';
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
import { rollCosmereTest, rollRecoveryDie } from '@/lib/dice';
import { downloadCharacterPdf } from '@/lib/pdfExport';
import { useAppUi } from '@/components/providers/ThemeContext';
import { CombatTurnBar } from './CombatTurnBar';
import { MetallicArtsConsole } from './MetallicArtsConsole';
import { StormlightPowersConsole } from './StormlightPowersConsole';
import { LevelUpModal } from './LevelUpModal';
import { ShareModal } from './ShareModal';

type MobileTab = 'overview' | 'skills' | 'powers' | 'gear' | 'story';
type SplitRightTab = 'combat_skills' | 'powers' | 'talents_gear' | 'story';

const REALM_CONFIG: {
  realm: Realm;
  title: string;
  leftAttr: AttributeKey;
  leftShort: string;
  rightAttr: AttributeKey;
  rightShort: string;
  defenseLabel: string;
}[] = [
  {
    realm: 'physical',
    title: 'Physical',
    leftAttr: 'strength',
    leftShort: 'STR',
    rightAttr: 'speed',
    rightShort: 'SPD',
    defenseLabel: 'Phys Def',
  },
  {
    realm: 'cognitive',
    title: 'Cognitive',
    leftAttr: 'intellect',
    leftShort: 'INT',
    rightAttr: 'willpower',
    rightShort: 'WIL',
    defenseLabel: 'Cog Def',
  },
  {
    realm: 'spiritual',
    title: 'Spiritual',
    leftAttr: 'awareness',
    leftShort: 'AWA',
    rightAttr: 'presence',
    rightShort: 'PRE',
    defenseLabel: 'Spir Def',
  },
];

function formatActionCost(cost: string): string {
  if (cost === '1') return '▶';
  if (cost === '2') return '▶▶';
  if (cost === '3') return '▶▶▶';
  if (cost === 'reaction') return '⚡';
  if (cost === 'free') return '▷';
  if (cost === 'passive') return '★';
  return '◆';
}

export function LiveCharacterSheet({
  character,
  readOnly = false,
  onUpdate,
  onCloneToRoster,
}: {
  character: Character;
  readOnly?: boolean;
  onUpdate?: (next: Character) => void;
  onCloneToRoster?: () => void;
}) {
  const { splitViewport, pushRoll, openGlossaryAt } = useAppUi();
  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');
  const [splitRightTab, setSplitRightTab] = useState<SplitRightTab>('combat_skills');
  const [levelUpOpen, setLevelUpOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Global roll toggles for instant tabletop rolling
  const [raiseStakes, setRaiseStakes] = useState(false);
  const [advantageNet, setAdvantageNet] = useState(0);

  // Quick forms
  const [condPickerOpen, setCondPickerOpen] = useState(false);
  const [newInjuryName, setNewInjuryName] = useState('');
  const [newInjurySeverity, setNewInjurySeverity] =
    useState<CharacterInjury['severity']>('shallow');
  const [newItemName, setNewItemName] = useState('');
  const [restNotice, setRestNotice] = useState<string | null>(null);
  const [expandedTalentId, setExpandedTalentId] = useState<string | null>(null);

  const stats = useMemo(() => computeDerivedStats(character), [character]);
  const isStormlight = character.settingId === 'stormlight';
  const setting = getSetting(character.settingId);
  const ancestryName = getAncestryName(character);
  const pathDisplay = getStartingPathLabel(character);
  const eraLabel = getEraLabel(character);
  const unlockedSurges = useMemo(() => getUnlockedSurgesForCharacter(character), [character]);
  const radiantOrder = character.radiantOrderId
    ? RADIANT_ORDERS_MAP[character.radiantOrderId]
    : null;
  const activeSingerForm =
    character.ancestryId === 'singer' && character.singerForm
      ? SINGER_FORMS[character.singerForm]
      : null;

  const commit = (next: Character) => {
    if (readOnly || !onUpdate) return;
    onUpdate(next);
  };

  // Vitals adjustments
  const adjustHealth = (delta: number) => {
    if (readOnly) return;
    let nextHp = character.live.currentHealth;
    let nextTemp = character.live.tempHealth;

    if (delta < 0) {
      let dmg = Math.abs(delta);
      if (nextTemp > 0) {
        const absorbed = Math.min(nextTemp, dmg);
        nextTemp -= absorbed;
        dmg -= absorbed;
      }
      nextHp = Math.max(0, nextHp - dmg);
    } else {
      nextHp = Math.min(stats.maxHealth, nextHp + delta);
    }

    commit({
      ...character,
      live: {
        ...character.live,
        currentHealth: nextHp,
        tempHealth: nextTemp,
      },
    });
  };

  const adjustTempHealth = (delta: number) => {
    if (readOnly) return;
    commit({
      ...character,
      live: {
        ...character.live,
        tempHealth: Math.max(0, character.live.tempHealth + delta),
      },
    });
  };

  const adjustFocus = (delta: number) => {
    if (readOnly) return;
    commit({
      ...character,
      live: {
        ...character.live,
        currentFocus: Math.max(0, Math.min(stats.maxFocus, character.live.currentFocus + delta)),
      },
    });
  };

  const adjustInvestiture = (delta: number) => {
    if (readOnly) return;
    commit({
      ...character,
      live: {
        ...character.live,
        currentInvestiture: Math.max(
          0,
          Math.min(stats.maxInvestiture, character.live.currentInvestiture + delta)
        ),
      },
    });
  };

  const handleShortRest = () => {
    const res = rollRecoveryDie(stats.recoveryDie, stats.effectiveAttributes.willpower);
    pushRoll(res);
    setRestNotice(
      `Short Rest rolled ${res.total} (${stats.recoveryDie} + ${stats.effectiveAttributes.willpower} WIL). Split across Health & Focus!`
    );
    setTimeout(() => setRestNotice(null), 5000);
  };

  const handleLongRest = () => {
    if (readOnly) return;
    const reducedConditions = character.live.conditions
      .map((c) => {
        if (c.id === 'exhausted' && c.value) {
          const nextVal = c.value - 1;
          return nextVal > 0 ? { ...c, value: nextVal, name: `Exhausted [-${nextVal}]` } : null;
        }
        return c;
      })
      .filter((c): c is ActiveCondition => c !== null);

    commit({
      ...character,
      live: {
        ...character.live,
        currentHealth: stats.maxHealth,
        tempHealth: 0,
        currentFocus: stats.maxFocus,
        turnType: 'none',
        actionsRemaining: 0,
        reactionAvailable: true,
        conditions: reducedConditions,
      },
    });
    setRestNotice('Long Rest complete: Health & Focus restored to maximum!');
    setTimeout(() => setRestNotice(null), 4000);
  };

  // Exhaustion penalty automatically applied to rolled skill tests
  const exhaustionPenalty = useMemo(() => {
    return character.live.conditions
      .filter((c) => c.id === 'exhausted')
      .reduce((sum, c) => sum + (c.value ?? 1), 0);
  }, [character.live.conditions]);

  const handleSkillRoll = (skillId: string) => {
    const def = ALL_SKILLS_MAP[skillId];
    if (!def) return;
    const mod = getSkillModifier(character, skillId, stats);
    const finalMod = mod.total - exhaustionPenalty;
    pushRoll(
      rollCosmereTest({
        label: `${def.name} Test`,
        subtitle: `${def.attributeShort} (${mod.attrBonus}) + Rank (${mod.rank})${
          mod.eruditionBonus ? ' + Erudition (1)' : ''
        }${exhaustionPenalty ? ` − Exhausted (${exhaustionPenalty})` : ''}`,
        modifier: finalMod,
        raiseStakes,
        advantageNet,
        mode: 'skill',
      })
    );
  };

  const handleWeaponStrike = (weapon: CharacterWeapon) => {
    const mod = getSkillModifier(character, weapon.skill, stats);
    const finalMod = mod.total - exhaustionPenalty;
    pushRoll(
      rollCosmereTest({
        label: `Strike: ${weapon.name}`,
        subtitle: `${ALL_SKILLS_MAP[weapon.skill]?.name ?? weapon.skill} • ${weapon.range}${
          weapon.traits.length ? ` • ${weapon.traits.join(', ')}` : ''
        }`,
        modifier: finalMod,
        raiseStakes,
        advantageNet,
        damageDie: weapon.damageDie,
        damageType: weapon.damageType,
        mode: 'attack',
      })
    );

    if (!readOnly && typeof weapon.ammo === 'number' && weapon.ammo > 0) {
      commit({
        ...character,
        weapons: character.weapons.map((w) =>
          w.id === weapon.id ? { ...w, ammo: Math.max(0, (w.ammo ?? 0) - 1) } : w
        ),
      });
    }
  };

  const handleReloadWeapon = (weaponId: string) => {
    if (readOnly) return;
    commit({
      ...character,
      weapons: character.weapons.map((w) =>
        w.id === weaponId && w.maxAmmo ? { ...w, ammo: w.maxAmmo } : w
      ),
    });
  };

  const handleUnarmedStrike = () => {
    const mod = getSkillModifier(character, 'athletics', stats);
    const diePart = stats.unarmedDamage.split(' ')[0] || '1';
    pushRoll(
      rollCosmereTest({
        label: 'Unarmed Strike',
        subtitle: `Athletics (+${mod.total}) • Melee`,
        modifier: mod.total - exhaustionPenalty,
        raiseStakes,
        advantageNet,
        damageDie: diePart,
        damageType: 'impact',
        mode: 'attack',
      })
    );
  };

  // Conditions & Injuries
  const toggleCondition = (condId: string) => {
    if (readOnly) return;
    const def = COSMERE_CONDITIONS.find((c) => c.id === condId);
    if (!def) return;
    const existing = character.live.conditions.find((c) => c.id === condId);

    if (existing) {
      if (def.hasValue) {
        const nextVal = (existing.value ?? 1) + 1;
        commit({
          ...character,
          live: {
            ...character.live,
            conditions: character.live.conditions.map((c) =>
              c.id === condId
                ? {
                    ...c,
                    value: nextVal,
                    name: `${def.name.split(' [')[0]} [${def.isPositive ? '+' : '-'}${nextVal}]`,
                  }
                : c
            ),
          },
        });
      } else {
        commit({
          ...character,
          live: {
            ...character.live,
            conditions: character.live.conditions.filter((c) => c.id !== condId),
          },
        });
      }
    } else {
      commit({
        ...character,
        live: {
          ...character.live,
          conditions: [
            ...character.live.conditions,
            {
              id: def.id,
              name: def.hasValue
                ? `${def.name.split(' [')[0]} [${def.isPositive ? '+1' : '-1'}]`
                : def.name,
              value: def.hasValue ? 1 : undefined,
              targetAttribute:
                def.id === 'enhanced' || def.id === 'diminished' ? 'strength' : undefined,
            },
          ],
        },
      });
    }
  };

  const removeCondition = (condId: string) => {
    if (readOnly) return;
    commit({
      ...character,
      live: {
        ...character.live,
        conditions: character.live.conditions.filter((c) => c.id !== condId),
      },
    });
  };

  const addInjury = () => {
    if (readOnly || !newInjuryName.trim()) return;
    const entry: CharacterInjury = {
      id: `inj_${Date.now()}`,
      name: newInjuryName.trim(),
      severity: newInjurySeverity,
      effect:
        newInjurySeverity === 'flesh_wound'
          ? 'Minor scar; heals after a Long Rest.'
          : newInjurySeverity === 'shallow'
          ? 'Imposes −1 Exhausted until treated.'
          : newInjurySeverity === 'vicious'
          ? 'Severe wound; requires Medicine & extended rest.'
          : 'Permanent scar or lasting impairment.',
      healed: false,
    };
    commit({
      ...character,
      live: {
        ...character.live,
        injuries: [entry, ...character.live.injuries],
      },
    });
    setNewInjuryName('');
  };

  // Goals toggle
  const toggleGoalStep = (goalId: string, stepIdx: number) => {
    if (readOnly) return;
    commit({
      ...character,
      goals: character.goals.map((g) => {
        if (g.id !== goalId) return g;
        const nextCount = g.stepsCompleted === stepIdx + 1 ? stepIdx : stepIdx + 1;
        return {
          ...g,
          stepsCompleted: nextCount,
          completed: nextCount >= g.stepsTotal,
        };
      }),
    });
  };

  // Gear helpers
  const adjustItemQty = (itemId: string, delta: number) => {
    if (readOnly) return;
    commit({
      ...character,
      items: character.items
        .map((it) => (it.id === itemId ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0),
    });
  };

  const addCustomItem = () => {
    if (readOnly || !newItemName.trim()) return;
    commit({
      ...character,
      items: [
        ...character.items,
        {
          id: `item_${Date.now()}`,
          name: newItemName.trim(),
          quantity: 1,
          category: 'gear',
        },
      ],
    });
    setNewItemName('');
  };

  const adjustCurrency = (field: 'primary' | 'secondary', delta: number) => {
    if (readOnly) return;
    commit({
      ...character,
      currency: {
        ...character.currency,
        [field]: Math.max(0, character.currency[field] + delta),
      },
    });
  };

  const toggleArmorEquip = (armorId: string) => {
    if (readOnly) return;
    commit({
      ...character,
      armor: character.armor.map((a) =>
        a.id === armorId ? { ...a, equipped: !a.equipped } : a
      ),
    });
  };

  // Derived percentage fills
  const hpPct = stats.maxHealth > 0 ? Math.min(100, (character.live.currentHealth / stats.maxHealth) * 100) : 0;
  const focusPct = stats.maxFocus > 0 ? Math.min(100, (character.live.currentFocus / stats.maxFocus) * 100) : 0;
  const invPct =
    stats.maxInvestiture > 0
      ? Math.min(100, (character.live.currentInvestiture / stats.maxInvestiture) * 100)
      : 0;

  const showInvestiture =
    stats.hasInvestiture ||
    character.allomanticMetals.length > 0 ||
    character.feruchemicalMetals.length > 0 ||
    Boolean(character.radiantOrderId) ||
    Boolean(activeSingerForm?.grantsInvestiture);

  const hasMistbornPowers =
    character.allomanticMetals.length > 0 ||
    character.feruchemicalMetals.length > 0 ||
    character.ancestryId === 'kandra' ||
    character.hemalurgicSpikes.length > 0 ||
    character.medallions.length > 0;

  const hasStormlightPowers =
    Boolean(character.radiantOrderId) ||
    unlockedSurges.length > 0 ||
    character.ancestryId === 'singer' ||
    Boolean(character.shardblade?.owned) ||
    Boolean(character.shardplate?.owned) ||
    (character.fabrials?.length ?? 0) > 0;

  // ============================================================================
  // REUSABLE SECTION BLOCKS (Adaptive Desktop, Mobile & Split-Viewport Sheet)
  // ============================================================================

  const characterBannerBlock = (
    <section className="panel stack-sm">
      <div className="flex-between" style={{ alignItems: 'flex-start' }}>
        <div className="stack-xs">
          <div className="flex-row" style={{ gap: '0.45rem' }}>
            <h1 style={{ fontSize: 'clamp(1.35rem, 2.8vw, 1.95rem)' }}>
              {character.name || (isStormlight ? 'Unnamed Rosharan Hero' : 'Unnamed Scadrian Hero')}
            </h1>
            <span className="tag tag-brass font-mono">
              Lv {character.level} • Tier {stats.tier}
            </span>
            <span className={`tag ${isStormlight ? 'tag-cognitive' : 'tag-physical'}`}>
              {setting.worldName}
            </span>
            {readOnly && <span className="tag">Shared Read-Only View</span>}
          </div>

          <p className="text-sm text-secondary">
            <strong>{ancestryName}</strong> • <strong>{pathDisplay}</strong> • {eraLabel}
            {character.pronouns ? ` • (${character.pronouns})` : ''}
            {character.playerName ? ` • Player: ${character.playerName}` : ''}
          </p>

          {character.concept && (
            <p className="text-xs text-muted">{character.concept}</p>
          )}

          {/* Setting Power Badges */}
          {(character.allomanticMetals.length > 0 ||
            character.feruchemicalMetals.length > 0 ||
            radiantOrder ||
            unlockedSurges.length > 0 ||
            activeSingerForm ||
            character.shardblade?.owned ||
            character.shardplate?.owned) && (
            <div className="flex-row" style={{ gap: '0.35rem', paddingTop: '0.15rem' }}>
              {radiantOrder && (
                <span className="tag tag-spiritual">
                  <Sparkles size={11} /> {radiantOrder.name.replace(' (GM-Approved)', '')} •{' '}
                  {character.radiantIdeal ? `Ideal ${character.radiantIdeal}` : 'Aspirant'}
                  {character.enlightenedSpren ? ' (Enlightened)' : ''}
                </span>
              )}
              {unlockedSurges.map((sId) => (
                <span key={`surge_${sId}`} className="tag tag-cognitive">
                  {SURGES_MAP[sId]?.name ?? sId}
                </span>
              ))}
              {activeSingerForm && (
                <span className="tag tag-brass">
                  Form: {activeSingerForm.name}
                  {activeSingerForm.carapaceDeflect > 0
                    ? ` (Deflect ${activeSingerForm.carapaceDeflect})`
                    : ''}
                </span>
              )}
              {(character.shardblade?.owned || (character.radiantIdeal ?? 0) >= 3) && (
                <span className="tag tag-physical">
                  <Swords size={11} />{' '}
                  {character.shardblade?.type === 'radiant' || (character.radiantIdeal ?? 0) >= 3
                    ? 'Radiant Shardblade'
                    : 'Deadeye Shardblade'}
                </span>
              )}
              {(character.shardplate?.owned || (character.radiantIdeal ?? 0) >= 4) && (
                <span className="tag tag-physical">
                  <Shield size={11} />{' '}
                  {character.shardplate?.type === 'radiant' || (character.radiantIdeal ?? 0) >= 4
                    ? 'Radiant Shardplate'
                    : 'Deadeye Shardplate'}
                </span>
              )}
              {character.allomanticMetals.map((m) => (
                <span key={`a_${m}`} className="tag tag-physical">
                  <Flame size={11} /> {METALS_MAP[m]?.name ?? m} ({METALS_MAP[m]?.mistingName})
                </span>
              ))}
              {character.feruchemicalMetals.map((m) => (
                <span key={`f_${m}`} className="tag tag-cognitive">
                  <Sparkles size={11} /> {METALS_MAP[m]?.name ?? m} ({METALS_MAP[m]?.ferringName})
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="flex-row" style={{ gap: '0.4rem' }}>
          {!readOnly && character.level < 20 && (
            <button
              type="button"
              id="btn-open-levelup"
              className="btn btn-primary btn-sm"
              onClick={() => setLevelUpOpen(true)}
            >
              <ArrowUpCircle size={15} /> Level Up
            </button>
          )}
          {!readOnly && (
            <Link
              href={`/builder?id=${character.id}`}
              id="btn-edit-in-builder"
              className="btn btn-sm"
            >
              <Edit3 size={14} /> Edit
            </Link>
          )}
          {readOnly && onCloneToRoster && (
            <button
              type="button"
              id="btn-clone-shared"
              className="btn btn-primary btn-sm"
              onClick={onCloneToRoster}
            >
              <Copy size={14} /> Clone to My Roster
            </button>
          )}
          <button
            type="button"
            id="btn-open-share"
            className="btn btn-sm"
            onClick={() => setShareOpen(true)}
          >
            <Share2 size={14} /> Share
          </button>
          <button
            type="button"
            id="btn-download-pdf"
            className="btn btn-sm"
            onClick={() => downloadCharacterPdf(character)}
          >
            <Download size={14} /> PDF
          </button>
          {!readOnly && (
            <Link
              href={`/character/${character.id}/print`}
              id="btn-print-sheet"
              className="btn btn-ghost btn-sm"
              title="Open 2-Page Print Preview"
            >
              <Printer size={14} /> Print
            </Link>
          )}
        </div>
      </div>
    </section>
  );

  const vitalsAndDerivedBlock = (
    <section className="stack-sm">
      <div className="vitals-grid">
        {/* Health */}
        <div className="vital-card">
          <div className="flex-between">
            <span className="field-label" style={{ marginBottom: 0 }}>
              <Heart size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--status-danger)' }} />
              Health
            </span>
            <span className="font-mono" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              {character.live.currentHealth} / {stats.maxHealth}
              {character.live.tempHealth > 0 && (
                <span className="text-xs text-brass"> (+{character.live.tempHealth})</span>
              )}
            </span>
          </div>
          <div className="vital-bar-track">
            <div
              className="vital-bar-fill"
              style={{
                width: `${hpPct}%`,
                background: hpPct <= 25 ? 'var(--status-danger)' : 'var(--status-success)',
              }}
            />
          </div>
          {!readOnly && (
            <div className="flex-between" style={{ gap: '0.25rem' }}>
              <div className="stepper-controls">
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28, fontSize: '0.75rem' }} onClick={() => adjustHealth(-5)}>
                  −5
                </button>
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustHealth(-1)}>
                  −
                </button>
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustHealth(1)}>
                  +
                </button>
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28, fontSize: '0.75rem' }} onClick={() => adjustHealth(5)}>
                  +5
                </button>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ padding: '0.15rem 0.45rem', minHeight: 26, fontSize: '0.7rem' }}
                onClick={() => adjustTempHealth(1)}
                title="Add +1 Temporary Health"
              >
                +Temp
              </button>
            </div>
          )}
        </div>

        {/* Focus */}
        <div className="vital-card">
          <div className="flex-between">
            <span className="field-label" style={{ marginBottom: 0 }}>
              <Target size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--realm-cognitive)' }} />
              Focus
            </span>
            <span className="font-mono" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              {character.live.currentFocus} / {stats.maxFocus}
            </span>
          </div>
          <div className="vital-bar-track">
            <div
              className="vital-bar-fill"
              style={{ width: `${focusPct}%`, background: 'var(--realm-cognitive)' }}
            />
          </div>
          {!readOnly && (
            <div className="flex-between">
              <div className="stepper-controls">
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustFocus(-1)}>
                  −
                </button>
                <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustFocus(1)}>
                  +
                </button>
              </div>
              <span className="text-xs text-muted">Dodge • Graze • Talents</span>
            </div>
          )}
        </div>

        {/* Investiture */}
        {showInvestiture && (
          <div className="vital-card">
            <div className="flex-between">
              <span className="field-label" style={{ marginBottom: 0 }}>
                <Flame size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--accent-brass)' }} />
                Investiture
              </span>
              <span className="font-mono text-brass" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                {character.live.currentInvestiture} / {stats.maxInvestiture}
              </span>
            </div>
            <div className="vital-bar-track">
              <div
                className="vital-bar-fill"
                style={{ width: `${invPct}%`, background: 'var(--accent-brass)' }}
              />
            </div>
            {!readOnly && (
              <div className="flex-between">
                <div className="stepper-controls">
                  <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustInvestiture(-1)}>
                    −
                  </button>
                  <button type="button" className="stepper-btn" style={{ minWidth: 28, minHeight: 28 }} onClick={() => adjustInvestiture(1)}>
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '0.15rem 0.45rem', minHeight: 26, fontSize: '0.72rem' }}
                  onClick={() => adjustInvestiture(stats.maxInvestiture)}
                >
                  Refill
                </button>
              </div>
            )}
          </div>
        )}

        {/* Deflect + Rests */}
        <div className="vital-card">
          <div className="flex-between">
            <span className="field-label" style={{ marginBottom: 0 }}>
              <Shield size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--realm-physical)' }} />
              Deflect
            </span>
            <span className="font-mono" style={{ fontWeight: 700, fontSize: '1.15rem' }}>
              {stats.deflect}
            </span>
          </div>
          <span className="text-xs text-secondary">
            Subtracts {stats.deflect} from incoming physical/impact weapon damage.
          </span>
          <div className="flex-row" style={{ gap: '0.35rem', marginTop: 'auto' }}>
            <button
              type="button"
              id="btn-short-rest"
              className="btn btn-sm"
              style={{ flex: 1, minHeight: 28, fontSize: '0.73rem' }}
              onClick={handleShortRest}
              title={`Roll Recovery Die (${stats.recoveryDie} + WIL)`}
            >
              <Sun size={12} /> Recover
            </button>
            {!readOnly && (
              <button
                type="button"
                id="btn-long-rest"
                className="btn btn-sm"
                style={{ flex: 1, minHeight: 28, fontSize: '0.73rem' }}
                onClick={handleLongRest}
                title="Full HP & Focus restore, −1 Exhausted"
              >
                <Moon size={12} /> Long Rest
              </button>
            )}
          </div>
        </div>
      </div>

      {restNotice && (
        <div className="teach-box" style={{ padding: '0.55rem 0.85rem' }}>
          <Sparkles size={15} className="teach-box-icon" />
          <span className="text-xs">{restNotice}</span>
        </div>
      )}

      {/* Derived Quick Reference Bar */}
      <div className="panel panel-compact flex-between" style={{ gap: '0.5rem' }}>
        <div className="flex-row" style={{ gap: '0.5rem' }}>
          <span className="tag">
            Move: <strong className="font-mono">{stats.movementRate} ft.</strong>
          </span>
          <span className="tag">
            Recovery: <strong className="font-mono">{stats.recoveryDie}</strong>
          </span>
          <span className="tag">
            Senses: <strong className="font-mono">{stats.sensesRange}</strong>
          </span>
          <span className="tag">
            Carry / Lift:{' '}
            <strong className="font-mono">
              {stats.carryingCapacity} / {stats.liftingCapacity}
            </strong>
          </span>
          {character.ancestryId === 'kandra' && character.kandraBlessing && (
            <span className="tag tag-brass">
              {KANDRA_BLESSINGS[character.kandraBlessing].name}
            </span>
          )}
          {activeSingerForm && (
            <span className="tag tag-brass">
              Singer: {activeSingerForm.name}
            </span>
          )}
          {radiantOrder && (
            <span className="tag tag-spiritual">
              Spren: {character.sprenName || radiantOrder.sprenType}
            </span>
          )}
          {isStormlight && (character.live.infusedSpheres ?? 0) > 0 && (
            <span className="tag tag-cognitive">
              Infused Spheres: <strong className="font-mono">{character.live.infusedSpheres}</strong>
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => openGlossaryAt('defense')}
        >
          <BookOpen size={13} /> How Stats Work
        </button>
      </div>
    </section>
  );

  const rollControlsStrip = (
    <div className="panel panel-compact flex-between" style={{ gap: '0.5rem' }}>
      <div className="flex-row" style={{ gap: '0.45rem' }}>
        <Dices size={15} className="text-brass" />
        <span className="text-xs text-secondary">
          Click any skill or weapon below to roll automatically:
        </span>
      </div>
      <div className="flex-row" style={{ gap: '0.4rem' }}>
        <button
          type="button"
          id="btn-sheet-plotdie-toggle"
          className={`btn btn-sm ${raiseStakes ? 'btn-primary' : ''}`}
          onClick={() => setRaiseStakes((v) => !v)}
          title="Roll the d6 Plot Die alongside your d20 (Raise the Stakes)"
        >
          <Sparkles size={13} /> Plot Die: {raiseStakes ? 'ON' : 'OFF'}
        </button>
        <div className="stepper-controls">
          <button
            type="button"
            className="stepper-btn"
            style={{ minWidth: 28, minHeight: 28 }}
            onClick={() => setAdvantageNet((a) => Math.max(-2, a - 1))}
            title="Add Disadvantage die"
          >
            −
          </button>
          <span
            className="tag font-mono"
            style={{ minWidth: 76, justifyContent: 'center' }}
          >
            {advantageNet > 0
              ? `Adv +${advantageNet}`
              : advantageNet < 0
              ? `Disadv ${advantageNet}`
              : 'Normal'}
          </span>
          <button
            type="button"
            className="stepper-btn"
            style={{ minWidth: 28, minHeight: 28 }}
            onClick={() => setAdvantageNet((a) => Math.min(2, a + 1))}
            title="Add Advantage die"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );

  const realmsGridBlock = (
    <section className="stack-sm">
      {rollControlsStrip}

      <div className="realms-grid">
        {REALM_CONFIG.map((rc) => {
          const defenseVal =
            rc.realm === 'physical'
              ? stats.physicalDefense
              : rc.realm === 'cognitive'
              ? stats.cognitiveDefense
              : stats.spiritualDefense;
          const skills = [...SKILLS_BY_REALM[rc.realm]];
          if (rc.realm === 'cognitive') {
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
              surgeSkill.realm === rc.realm &&
              !skills.some((s) => s.id === surgeSkill.id)
            ) {
              skills.push(surgeSkill);
            }
          }

          return (
            <div key={rc.realm} className="realm-card">
              <div className="realm-header" data-realm={rc.realm}>
                <strong className="font-display" style={{ fontSize: '0.92rem' }}>
                  {rc.title}
                </strong>
                <span className="text-xs font-mono">10 + {rc.leftShort} + {rc.rightShort}</span>
              </div>

              <div className="realm-triad">
                <div className="stat-tile">
                  <div className="stat-tile-label">{rc.leftShort}</div>
                  <div className="stat-tile-val">{stats.effectiveAttributes[rc.leftAttr]}</div>
                </div>
                <div className="stat-tile stat-tile-defense">
                  <div className="stat-tile-label">{rc.defenseLabel}</div>
                  <div className="stat-tile-val text-brass">{defenseVal}</div>
                </div>
                <div className="stat-tile">
                  <div className="stat-tile-label">{rc.rightShort}</div>
                  <div className="stat-tile-val">{stats.effectiveAttributes[rc.rightAttr]}</div>
                </div>
              </div>

              <div>
                {skills.map((sk) => {
                  const mod = getSkillModifier(character, sk.id, stats);
                  const effectiveTotal = mod.total - exhaustionPenalty;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      className="skill-row"
                      onClick={() => handleSkillRoll(sk.id)}
                      title={`${sk.shortDesc} — Click to roll d20 + ${effectiveTotal}`}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <span
                            className="text-sm"
                            style={{
                              fontWeight: mod.rank > 0 || sk.isInvested ? 700 : 500,
                              color: sk.isInvested ? 'var(--accent-brass-bright)' : undefined,
                            }}
                          >
                            {sk.name}
                          </span>
                          <span className="text-xs text-muted font-mono">{sk.attributeShort}</span>
                        </div>
                        <div className="rank-pips" style={{ marginTop: 2 }}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className="rank-pip"
                              data-filled={i < mod.rank ? 'true' : 'false'}
                              data-erudition={
                                i === mod.rank && mod.eruditionBonus > 0 ? 'true' : 'false'
                              }
                            />
                          ))}
                        </div>
                      </div>
                      <span
                        className="font-mono"
                        style={{
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color:
                            mod.rank > 0 ? 'var(--accent-brass-bright)' : 'var(--text-primary)',
                        }}
                      >
                        {effectiveTotal >= 0 ? `+${effectiveTotal}` : effectiveTotal}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  const conditionsAndInjuriesBlock = (
    <section className="panel stack-sm">
      <div className="flex-between">
        <div className="flex-row">
          <AlertTriangle size={16} className="text-brass" />
          <h3 style={{ fontSize: '1rem' }}>Conditions &amp; Injuries</h3>
        </div>
        {!readOnly && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setCondPickerOpen((v) => !v)}
          >
            <Plus size={13} /> {condPickerOpen ? 'Close Picker' : 'Add Condition'}
          </button>
        )}
      </div>

      {/* Active Conditions */}
      {character.live.conditions.length === 0 ? (
        <p className="text-xs text-muted">
          No active conditions. Click &ldquo;Add Condition&rdquo; during play to track Exhausted,
          Determined, Prone, Enhanced, etc.
        </p>
      ) : (
        <div className="flex-row" style={{ gap: '0.4rem' }}>
          {character.live.conditions.map((cond) => {
            const def = COSMERE_CONDITIONS.find((c) => c.id === cond.id);
            return (
              <span
                key={cond.id}
                className={`tag ${def?.isPositive ? 'tag-success' : 'tag-danger'}`}
                title={def?.rules}
              >
                {cond.name}
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => removeCondition(cond.id)}
                    style={{
                      border: 0,
                      background: 'transparent',
                      padding: 0,
                      display: 'inline-flex',
                      marginLeft: 2,
                    }}
                    aria-label={`Remove ${cond.name}`}
                  >
                    <X size={12} />
                  </button>
                )}
              </span>
            );
          })}
        </div>
      )}

      {condPickerOpen && !readOnly && (
        <div
          className="panel-recessed flex-row"
          style={{ gap: '0.35rem', padding: '0.65rem' }}
        >
          {COSMERE_CONDITIONS.map((c) => {
            const active = character.live.conditions.some((ac) => ac.id === c.id);
            return (
              <button
                key={c.id}
                type="button"
                className={`btn btn-sm ${active ? 'btn-active' : ''}`}
                style={{ minHeight: 28, fontSize: '0.73rem' }}
                onClick={() => toggleCondition(c.id)}
                title={c.rules}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Injuries */}
      <hr className="divider" />
      <div className="stack-xs">
        <strong className="text-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Injuries ({character.live.injuries.filter((i) => !i.healed).length} active)
        </strong>
        {character.live.injuries.map((inj) => (
          <div key={inj.id} className="panel-recessed flex-between" style={{ padding: '0.5rem 0.7rem' }}>
            <div>
              <strong
                className="text-xs"
                style={{ textDecoration: inj.healed ? 'line-through' : undefined }}
              >
                {inj.name}
              </strong>{' '}
              <span className="tag" style={{ fontSize: '0.66rem' }}>
                {inj.severity.replace('_', ' ')}
              </span>
              <p className="text-xs text-muted">{inj.effect}</p>
            </div>
            {!readOnly && (
              <div className="flex-row" style={{ gap: '0.25rem' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    commit({
                      ...character,
                      live: {
                        ...character.live,
                        injuries: character.live.injuries.map((x) =>
                          x.id === inj.id ? { ...x, healed: !x.healed } : x
                        ),
                      },
                    })
                  }
                >
                  <Check size={13} /> {inj.healed ? 'Reopen' : 'Healed'}
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    commit({
                      ...character,
                      live: {
                        ...character.live,
                        injuries: character.live.injuries.filter((x) => x.id !== inj.id),
                      },
                    })
                  }
                  aria-label="Delete injury"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )}
          </div>
        ))}
        {!readOnly && (
          <div className="flex-row" style={{ gap: '0.4rem' }}>
            <input
              type="text"
              className="input"
              style={{ flex: 2, minHeight: 34, fontSize: '0.82rem' }}
              placeholder="Record an injury (e.g., Fractured Rib, Grazed Shoulder)..."
              value={newInjuryName}
              onChange={(e) => setNewInjuryName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addInjury();
              }}
            />
            <select
              className="select"
              style={{ flex: 1, minHeight: 34, fontSize: '0.8rem' }}
              value={newInjurySeverity}
              onChange={(e) => setNewInjurySeverity(e.target.value as CharacterInjury['severity'])}
            >
              <option value="flesh_wound">Flesh Wound</option>
              <option value="shallow">Shallow</option>
              <option value="vicious">Vicious</option>
              <option value="permanent">Permanent</option>
            </select>
            <button type="button" className="btn btn-sm" onClick={addInjury}>
              <Plus size={13} /> Add
            </button>
          </div>
        )}
      </div>
    </section>
  );

  const weaponsBlock = (
    <section className="panel stack-sm">
      <div className="flex-between">
        <div className="flex-row">
          <Swords size={17} className="text-brass" />
          <h3 style={{ fontSize: '1.05rem' }}>Weapons &amp; Strikes</h3>
        </div>
        <button type="button" className="btn btn-sm" onClick={handleUnarmedStrike}>
          <Dices size={13} /> Unarmed ({stats.unarmedDamage})
        </button>
      </div>

      {character.weapons.length === 0 ? (
        <p className="text-xs text-muted">
          No weapons equipped. Use Unarmed Strike above or add weapons in the Builder.
        </p>
      ) : (
        <div className="grid-2">
          {character.weapons.map((w) => {
            const mod = getSkillModifier(character, w.skill, stats).total - exhaustionPenalty;
            const outOfAmmo = typeof w.ammo === 'number' && w.ammo <= 0;
            return (
              <div key={w.id} className="panel-recessed stack-xs">
                <div className="flex-between">
                  <strong className="text-sm">{w.name}</strong>
                  <span className="tag tag-brass font-mono">
                    {mod >= 0 ? `+${mod}` : mod} • {w.damageDie} {w.damageType}
                  </span>
                </div>
                <div className="text-xs text-secondary">
                  {ALL_SKILLS_MAP[w.skill]?.name ?? w.skill} • Range: {w.range}
                  {w.traits.length > 0 ? ` • ${w.traits.join(', ')}` : ''}
                </div>
                {w.expertTrait && (
                  <div className="text-xs text-muted">Expert Trait: {w.expertTrait}</div>
                )}
                <div className="flex-between" style={{ paddingTop: '0.2rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={outOfAmmo}
                    onClick={() => handleWeaponStrike(w)}
                  >
                    <Dices size={13} /> {outOfAmmo ? 'Empty — Reload' : 'Roll Strike'}
                  </button>
                  {typeof w.ammo === 'number' && w.maxAmmo && (
                    <div className="flex-row" style={{ gap: '0.35rem' }}>
                      <span className="tag font-mono">
                        Ammo: {w.ammo}/{w.maxAmmo}
                      </span>
                      {!readOnly && w.ammo < w.maxAmmo && (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => handleReloadWeapon(w.id)}
                        >
                          <RefreshCw size={12} /> Reload
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );

  const powersBlock =
    hasStormlightPowers || hasMistbornPowers ? (
      <div className="stack-md">
        {hasStormlightPowers && (
          <StormlightPowersConsole character={character} readOnly={readOnly} onUpdate={commit} />
        )}
        {hasMistbornPowers && (
          <MetallicArtsConsole character={character} readOnly={readOnly} onUpdate={commit} />
        )}
      </div>
    ) : (
      <section className="panel stack-xs">
        <div className="flex-row">
          <Sparkles size={16} className="text-brass" />
          <h3 style={{ fontSize: '1rem' }}>
            {isStormlight
              ? 'Heroic Path Specialist (Non-Radiant)'
              : 'Heroic Path Specialist (Non-Metalborn)'}
          </h3>
        </div>
        <p className="text-sm text-secondary">
          {isStormlight
            ? `${character.name || 'This hero'} relies on grit, steel, and Heroic Path talents rather than Surgebinding. If you later speak the First Ideal with a spren, claim a Deadeye Shardblade or Shardplate, or acquire Fabrials during play, you can add them in the Builder or during Level-Up and track them right here.`
            : `${character.name || 'This hero'} relies on grit, training, and Heroic Path talents rather than innate Allomancy or Feruchemy. If you later acquire an unkeyed Southern Scadrian Medallion or Hemalurgic Spike during a campaign, you can add it in the Builder and track it right here.`}
        </p>
      </section>
    );

  const talentsAndGearBlock = (
    <div className="stack-md">
      {/* Talents */}
      <section className="panel stack-sm">
        <div className="flex-between">
          <div className="flex-row">
            <Sparkles size={16} className="text-brass" />
            <h3 style={{ fontSize: '1.05rem' }}>
              Acquired Talents ({character.talents.length})
            </h3>
          </div>
          <span className="text-xs text-muted">Click any talent for full tabletop rules</span>
        </div>

        <div className="grid-2">
          {character.talents.map((tId) => {
            const def = getTalentById(tId, character.settingId);
            if (!def) return null;
            const expanded = expandedTalentId === tId;
            return (
              <button
                key={tId}
                type="button"
                className="selectable-card stack-xs"
                style={{ padding: '0.75rem 0.9rem' }}
                onClick={() => setExpandedTalentId(expanded ? null : tId)}
              >
                <div className="flex-between" style={{ width: '100%' }}>
                  <strong className="text-sm">{def.name}</strong>
                  <span className="tag tag-brass font-mono">
                    {formatActionCost(def.actionCost)} {def.treeName}
                  </span>
                </div>
                <p className="text-xs text-secondary">{def.summary}</p>
                {expanded && (
                  <div
                    className="stack-xs text-xs"
                    style={{
                      marginTop: '0.25rem',
                      paddingTop: '0.45rem',
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <p>{def.rules}</p>
                    {def.beginnerTip && (
                      <p className="text-brass">Tip: {def.beginnerTip}</p>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Expertises */}
      <section className="panel stack-sm">
        <h3 style={{ fontSize: '1rem' }}>Cultural &amp; Learned Expertises</h3>
        <div className="flex-row" style={{ gap: '0.4rem' }}>
          {character.culturalExpertises.map((c) => (
            <span key={c} className="tag tag-brass">
              Culture: {c}
            </span>
          ))}
          {character.expertises.map((ex) => (
            <span key={ex.id} className="tag">
              {ex.name} ({ex.category})
            </span>
          ))}
          {character.culturalExpertises.length === 0 && character.expertises.length === 0 && (
            <span className="text-xs text-muted">No expertises added yet.</span>
          )}
        </div>
      </section>

      {/* Armor, Currency & Gear */}
      <section className="panel stack-sm">
        <div className="flex-between">
          <div className="flex-row">
            <Backpack size={16} className="text-brass" />
            <h3 style={{ fontSize: '1.05rem' }}>Armor, Gear &amp; Currency</h3>
          </div>
          <div className="flex-row" style={{ gap: '0.5rem' }}>
            <div className="panel-recessed flex-row" style={{ padding: '0.3rem 0.6rem', gap: '0.4rem' }}>
              <Coins size={13} className="text-brass" />
              <span className="text-xs">{setting.currencyPrimary}:</span>
              {!readOnly && (
                <button type="button" className="stepper-btn" style={{ minWidth: 22, minHeight: 22 }} onClick={() => adjustCurrency('primary', -1)}>
                  −
                </button>
              )}
              <strong className="font-mono text-xs">{character.currency.primary}</strong>
              {!readOnly && (
                <button type="button" className="stepper-btn" style={{ minWidth: 22, minHeight: 22 }} onClick={() => adjustCurrency('primary', 1)}>
                  +
                </button>
              )}
            </div>
            <div className="panel-recessed flex-row" style={{ padding: '0.3rem 0.6rem', gap: '0.4rem' }}>
              <span className="text-xs">{setting.currencySecondary}:</span>
              {!readOnly && (
                <button type="button" className="stepper-btn" style={{ minWidth: 22, minHeight: 22 }} onClick={() => adjustCurrency('secondary', -1)}>
                  −
                </button>
              )}
              <strong className="font-mono text-xs">{character.currency.secondary}</strong>
              {!readOnly && (
                <button type="button" className="stepper-btn" style={{ minWidth: 22, minHeight: 22 }} onClick={() => adjustCurrency('secondary', 1)}>
                  +
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Armor */}
        {character.armor.length > 0 && (
          <div className="grid-2">
            {character.armor.map((a) => (
              <div key={a.id} className="panel-recessed flex-between">
                <div>
                  <strong className="text-sm">{a.name}</strong>
                  <div className="text-xs text-secondary">
                    Deflect +{a.deflect}
                    {a.traits.length > 0 ? ` • ${a.traits.join(', ')}` : ''}
                  </div>
                </div>
                {!readOnly ? (
                  <button
                    type="button"
                    className={`btn btn-sm ${a.equipped ? 'btn-primary' : ''}`}
                    onClick={() => toggleArmorEquip(a.id)}
                  >
                    {a.equipped ? 'Equipped' : 'Equip'}
                  </button>
                ) : (
                  <span className="tag">{a.equipped ? 'Equipped' : 'Stowed'}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Inventory Items */}
        <div className="grid-2">
          {character.items.map((it) => (
            <div key={it.id} className="panel-recessed flex-between" style={{ padding: '0.55rem 0.75rem' }}>
              <div>
                <strong className="text-xs">{it.name}</strong>
                {it.description && <p className="text-xs text-muted">{it.description}</p>}
              </div>
              <div className="stepper-controls">
                {!readOnly && (
                  <button
                    type="button"
                    className="stepper-btn"
                    style={{ minWidth: 24, minHeight: 24 }}
                    onClick={() => adjustItemQty(it.id, -1)}
                  >
                    −
                  </button>
                )}
                <span className="font-mono text-xs" style={{ minWidth: 24, textAlign: 'center' }}>
                  ×{it.quantity}
                </span>
                {!readOnly && (
                  <button
                    type="button"
                    className="stepper-btn"
                    style={{ minWidth: 24, minHeight: 24 }}
                    onClick={() => adjustItemQty(it.id, 1)}
                  >
                    +
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {!readOnly && (
          <div className="flex-row" style={{ gap: '0.45rem' }}>
            <input
              type="text"
              className="input"
              style={{ flex: 1, minHeight: 34, fontSize: '0.84rem' }}
              placeholder={
                isStormlight
                  ? 'Quick-add gear item (e.g., Sphere Pouch, Chull-Hide Waterskin, Spanreed)...'
                  : 'Quick-add gear item (e.g., Pouch of Boxing Coins, Rope, Lockpicks)...'
              }
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addCustomItem();
              }}
            />
            <button type="button" className="btn btn-sm" onClick={addCustomItem}>
              <Plus size={14} /> Add Gear
            </button>
          </div>
        )}
      </section>
    </div>
  );

  const storyAndNotesBlock = (
    <div className="stack-md">
      {/* Purpose & Obstacle */}
      <section className="grid-2">
        <div className="panel stack-xs">
          <span className="field-label" style={{ marginBottom: 0 }}>Purpose (What Drives You)</span>
          <p className="text-sm">{character.purpose || 'Not defined yet.'}</p>
        </div>
        <div className="panel stack-xs">
          <span className="field-label" style={{ marginBottom: 0 }}>Obstacle (What Holds You Back)</span>
          <p className="text-sm">{character.obstacle || 'Not defined yet.'}</p>
        </div>
      </section>

      {/* Goals Tracker */}
      <section className="panel stack-sm">
        <div className="flex-between">
          <div className="flex-row">
            <Target size={16} className="text-brass" />
            <h3 style={{ fontSize: '1.05rem' }}>
              {isStormlight ? 'Character & Radiant Goals' : 'Character & Metalborn Goals'}
            </h3>
          </div>
          <span className="text-xs text-muted">Tap pips as you complete milestones</span>
        </div>
        {character.goals.length === 0 ? (
          <p className="text-xs text-muted">No active goals tracked.</p>
        ) : (
          <div className="grid-2">
            {character.goals.map((g) => (
              <div key={g.id} className="panel-recessed stack-xs">
                <div className="flex-between">
                  <strong className="text-sm">{g.title}</strong>
                  <span className={`tag ${g.completed ? 'tag-success' : 'tag-brass'}`}>
                    {g.completed ? 'Completed!' : `${g.stepsCompleted}/${g.stepsTotal}`}
                  </span>
                </div>
                <p className="text-xs text-secondary">{g.description}</p>
                {g.reward && (
                  <p className="text-xs text-brass">Reward: {g.reward}</p>
                )}
                <div className="flex-row" style={{ gap: '0.35rem', paddingTop: '0.2rem' }}>
                  {Array.from({ length: g.stepsTotal }).map((_, idx) => {
                    const filled = idx < g.stepsCompleted;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={readOnly}
                        className={`btn btn-sm ${filled ? 'btn-primary' : ''}`}
                        style={{ minWidth: 32, minHeight: 28, padding: '0 0.45rem' }}
                        onClick={() => toggleGoalStep(g.id, idx)}
                      >
                        {filled ? <Check size={12} /> : idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Session Notes & Profile */}
      <section className="panel stack-sm">
        <div className="flex-row">
          <ScrollText size={16} className="text-brass" />
          <h3 style={{ fontSize: '1.05rem' }}>Session Notes &amp; Background</h3>
        </div>
        {(character.appearance || character.personality || character.backstory || character.connections) && (
          <div className="grid-2">
            {character.appearance && (
              <div className="panel-recessed stack-xs">
                <span className="field-label" style={{ marginBottom: 0 }}>Appearance</span>
                <p className="text-xs text-secondary">{character.appearance}</p>
              </div>
            )}
            {character.personality && (
              <div className="panel-recessed stack-xs">
                <span className="field-label" style={{ marginBottom: 0 }}>Personality</span>
                <p className="text-xs text-secondary">{character.personality}</p>
              </div>
            )}
            {character.backstory && (
              <div className="panel-recessed stack-xs">
                <span className="field-label" style={{ marginBottom: 0 }}>Backstory</span>
                <p className="text-xs text-secondary">{character.backstory}</p>
              </div>
            )}
            {character.connections && (
              <div className="panel-recessed stack-xs">
                <span className="field-label" style={{ marginBottom: 0 }}>Connections &amp; Allies</span>
                <p className="text-xs text-secondary">{character.connections}</p>
              </div>
            )}
          </div>
        )}

        <div>
          <label className="field-label" htmlFor="sheet-session-notes">
            Live Session Notes (Auto-Saved)
          </label>
          <textarea
            id="sheet-session-notes"
            className="textarea"
            readOnly={readOnly}
            placeholder={
              isStormlight
                ? 'Jot down Radiant oaths, spren notes, NPC names, or highstorm battle plans during play...'
                : 'Jot down clues, NPC names, heist plans, or mistborn mysteries during play...'
            }
            value={character.sessionNotes}
            onChange={(e) => commit({ ...character, sessionNotes: e.target.value })}
          />
        </div>
      </section>

      {/* Advancement History */}
      {character.advancementLog.length > 0 && (
        <section className="panel stack-xs">
          <h3 style={{ fontSize: '0.98rem' }}>Level-Up History</h3>
          {character.advancementLog.map((entry, idx) => (
            <div key={`${entry.level}_${idx}`} className="panel-recessed text-xs flex-between">
              <div>
                <strong className="text-brass">Level {entry.level}</strong>: +{entry.healthGained}{' '}
                HP
                {entry.attributeIncreased ? `, +1 ${entry.attributeIncreased.toUpperCase()}` : ''}
                {entry.skillsIncreased.length > 0
                  ? `, Skills: ${entry.skillsIncreased.map((s) => `${s.skill} +${s.amount}`).join(', ')}`
                  : ''}
                {entry.talentsGained.length > 0
                  ? `, Talents: ${entry.talentsGained
                      .map((id) => getTalentById(id, character.settingId)?.name ?? id)
                      .join(', ')}`
                  : ''}
              </div>
              <span className="text-muted font-mono">
                {new Date(entry.timestamp).toLocaleDateString()}
              </span>
            </div>
          ))}
        </section>
      )}
    </div>
  );

  // ============================================================================
  // RENDER — Native Split-Viewport OR Adaptive Desktop + Mobile-Tabbed Sheet
  // ============================================================================

  return (
    <div
      className={`container ${!splitViewport ? 'has-mobile-nav sheet-mobile-scoped' : ''}`}
      style={{ paddingBlock: '1.2rem 3rem' }}
    >
      {splitViewport ? (
        /* NATIVE MULTI-SEGMENT SPLIT-VIEWPORT LAYOUT */
        <div className="split-workspace">
          {/* LEFT PANE: Persistent Identity, Vitals, Defenses, Conditions */}
          <div className="split-pane-left stack-md">
            {characterBannerBlock}
            {vitalsAndDerivedBlock}
            {conditionsAndInjuriesBlock}
          </div>

          {/* RIGHT PANE: Actionable Combat, Skills, Powers, Gear, Story */}
          <div className="split-pane-right stack-md">
            <div className="split-tab-strip" role="tablist" aria-label="Character sheet sections">
              <button
                type="button"
                role="tab"
                className={`btn btn-sm ${splitRightTab === 'combat_skills' ? 'btn-primary' : ''}`}
                onClick={() => setSplitRightTab('combat_skills')}
              >
                <Swords size={14} /> Skills &amp; Combat
              </button>
              <button
                type="button"
                role="tab"
                className={`btn btn-sm ${splitRightTab === 'powers' ? 'btn-primary' : ''}`}
                onClick={() => setSplitRightTab('powers')}
              >
                {isStormlight ? <Sparkles size={14} /> : <Flame size={14} />}{' '}
                {isStormlight ? 'Surges & Shards' : 'Metallic Arts'}
              </button>
              <button
                type="button"
                role="tab"
                className={`btn btn-sm ${splitRightTab === 'talents_gear' ? 'btn-primary' : ''}`}
                onClick={() => setSplitRightTab('talents_gear')}
              >
                <Backpack size={14} /> Talents &amp; Gear
              </button>
              <button
                type="button"
                role="tab"
                className={`btn btn-sm ${splitRightTab === 'story' ? 'btn-primary' : ''}`}
                onClick={() => setSplitRightTab('story')}
              >
                <ScrollText size={14} /> Story &amp; Notes
              </button>
            </div>

            {splitRightTab === 'combat_skills' && (
              <div className="stack-md">
                <CombatTurnBar character={character} readOnly={readOnly} onUpdate={commit} />
                {weaponsBlock}
                {realmsGridBlock}
              </div>
            )}
            {splitRightTab === 'powers' && powersBlock}
            {splitRightTab === 'talents_gear' && talentsAndGearBlock}
            {splitRightTab === 'story' && storyAndNotesBlock}
          </div>
        </div>
      ) : (
        /* STANDARD DESKTOP + MOBILE PORTRAIT TABBED LAYOUT */
        <div className="stack-lg">
          {/* Overview Tab (Always shown on Desktop; Tab 1 on Mobile) */}
          <div
            className="sheet-tab-section stack-md"
            data-mobile-visible={mobileTab === 'overview' ? 'true' : 'false'}
          >
            {characterBannerBlock}
            {vitalsAndDerivedBlock}
            <CombatTurnBar character={character} readOnly={readOnly} onUpdate={commit} />
            {conditionsAndInjuriesBlock}
          </div>

          {/* Skills & Weapons Tab */}
          <div
            className="sheet-tab-section stack-md"
            data-mobile-visible={mobileTab === 'skills' ? 'true' : 'false'}
          >
            {realmsGridBlock}
            {weaponsBlock}
          </div>

          {/* Invested Powers Tab */}
          <div
            className="sheet-tab-section stack-md"
            data-mobile-visible={mobileTab === 'powers' ? 'true' : 'false'}
          >
            {powersBlock}
          </div>

          {/* Talents & Equipment Tab */}
          <div
            className="sheet-tab-section stack-md"
            data-mobile-visible={mobileTab === 'gear' ? 'true' : 'false'}
          >
            {talentsAndGearBlock}
          </div>

          {/* Story, Goals & Session Notes Tab */}
          <div
            className="sheet-tab-section stack-md"
            data-mobile-visible={mobileTab === 'story' ? 'true' : 'false'}
          >
            {storyAndNotesBlock}
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR (Mobile Portrait < 768px) */}
      {!splitViewport && (
        <nav className="mobile-sheet-nav no-print" aria-label="Mobile character sheet tabs">
          <button
            type="button"
            className="mobile-nav-btn"
            data-active={mobileTab === 'overview' ? 'true' : 'false'}
            onClick={() => setMobileTab('overview')}
          >
            <Activity size={18} />
            <span>Vitals</span>
          </button>
          <button
            type="button"
            className="mobile-nav-btn"
            data-active={mobileTab === 'skills' ? 'true' : 'false'}
            onClick={() => setMobileTab('skills')}
          >
            <Dices size={18} />
            <span>Skills</span>
          </button>
          <button
            type="button"
            className="mobile-nav-btn"
            data-active={mobileTab === 'powers' ? 'true' : 'false'}
            onClick={() => setMobileTab('powers')}
          >
            {isStormlight ? <Sparkles size={18} /> : <Flame size={18} />}
            <span>{isStormlight ? 'Surges' : 'Metals'}</span>
          </button>
          <button
            type="button"
            className="mobile-nav-btn"
            data-active={mobileTab === 'gear' ? 'true' : 'false'}
            onClick={() => setMobileTab('gear')}
          >
            <Backpack size={18} />
            <span>Gear</span>
          </button>
          <button
            type="button"
            className="mobile-nav-btn"
            data-active={mobileTab === 'story' ? 'true' : 'false'}
            onClick={() => setMobileTab('story')}
          >
            <ScrollText size={18} />
            <span>Story</span>
          </button>
        </nav>
      )}

      {/* MODALS */}
      {levelUpOpen && !readOnly && (
        <LevelUpModal
          character={character}
          onApply={commit}
          onClose={() => setLevelUpOpen(false)}
        />
      )}
      {shareOpen && (
        <ShareModal character={character} onClose={() => setShareOpen(false)} />
      )}
    </div>
  );
}
