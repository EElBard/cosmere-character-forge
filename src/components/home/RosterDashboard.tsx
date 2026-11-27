'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Cloud,
  Copy,
  Download,
  Edit3,
  Flame,
  Globe,
  Play,
  Plus,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { nanoid } from 'nanoid';
import type { Character } from '@/rules/core/types';
import { computeDerivedStats } from '@/rules/core/rules';
import { COSMERE_SETTINGS } from '@/rules/settings/registry';
import {
  MISTBORN_ANCESTRIES,
  MISTBORN_HEROIC_PATHS,
  MISTBORN_METALBORN_PATHS,
  MISTBORN_QUICK_ARCHETYPES,
} from '@/rules/settings/mistborn';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import type { QuickArchetypeDefinition } from '@/rules/settings/types';
import {
  deleteCharacterHybrid,
  fetchCloudCharacters,
  loadLocalCharacters,
  mergeLocalAndCloudCharacters,
  saveCharacterHybrid,
  saveLocalCharacter,
} from '@/lib/storage';
import { downloadCharacterPdf } from '@/lib/pdfExport';
import { buildCharacterFromArchetype } from '@/lib/archetypeBuilder';
import { useAppUi } from '@/components/providers/ThemeContext';
import { ShareModal } from '@/components/sheet/ShareModal';

function ClerkCloudSyncBridge({
  onSynced,
  onAuthChange,
}: {
  onSynced: (merged: Character[]) => void;
  onAuthChange: (signedIn: boolean) => void;
}) {
  const { isSignedIn, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded) return;
    onAuthChange(Boolean(isSignedIn));
    if (isSignedIn) {
      void fetchCloudCharacters().then((cloud) => {
        if (cloud.length > 0) {
          const merged = mergeLocalAndCloudCharacters(loadLocalCharacters(), cloud);
          onSynced(merged);
        }
      });
    }
  }, [isLoaded, isSignedIn, onSynced, onAuthChange]);

  return null;
}

export function RosterDashboard() {
  const router = useRouter();
  const { openGlossaryAt, clerkAvailable } = useAppUi();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [characters, setCharacters] = useState<Character[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [worldFilter, setWorldFilter] = useState<string>('all');
  const [shareTarget, setShareTarget] = useState<Character | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setCharacters(loadLocalCharacters());
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const flashNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(null), 3500);
  };

  const handleDelete = async (char: Character) => {
    const ok = window.confirm(`Delete "${char.name || 'Unnamed Hero'}" from your roster?`);
    if (!ok) return;
    await deleteCharacterHybrid(char.id, isSignedIn);
    setCharacters(loadLocalCharacters());
    flashNotice(`Removed ${char.name || 'character'}.`);
  };

  const handleDuplicate = async (char: Character) => {
    const copy: Character = {
      ...char,
      id: nanoid(12),
      name: `${char.name || 'Hero'} (Copy)`,
      shareSlug: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await saveCharacterHybrid(copy, isSignedIn);
    setCharacters(loadLocalCharacters());
    flashNotice(`Duplicated ${char.name || 'character'}.`);
  };

  const handleQuickStart = async (arch: QuickArchetypeDefinition, mode: 'play' | 'edit') => {
    const created = buildCharacterFromArchetype(arch, 1);
    await saveCharacterHybrid(created, isSignedIn);
    setCharacters(loadLocalCharacters());
    if (mode === 'play') {
      router.push(`/character/${created.id}`);
    } else {
      router.push(`/builder?id=${created.id}`);
    }
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Character;
        if (!parsed || !parsed.attributes || !parsed.settingId) {
          flashNotice('Could not read file — please select a valid .cosmere.json backup.');
          return;
        }
        const imported: Character = {
          ...parsed,
          id: parsed.id || nanoid(12),
          updatedAt: new Date().toISOString(),
        };
        saveLocalCharacter(imported);
        if (isSignedIn) {
          void saveCharacterHybrid(imported, true);
        }
        setCharacters(loadLocalCharacters());
        flashNotice(`Imported "${imported.name || 'Character'}" (Level ${imported.level})!`);
      } catch {
        flashNotice('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const visibleCharacters =
    worldFilter === 'all'
      ? characters
      : characters.filter((c) => c.settingId === worldFilter);

  return (
    <div className="container stack-lg" style={{ paddingBlock: '1.5rem 4rem' }}>
      {clerkAvailable && (
        <ClerkCloudSyncBridge
          onSynced={setCharacters}
          onAuthChange={setIsSignedIn}
        />
      )}

      {/* BESPOKE SCADRIAL HERO BANNER */}
      <section className="hero-banner">
        <img
          src="/images/scadrial-hero.jpg"
          alt="Mist-shrouded Scadrial skyline of Luthadel and Elendel"
          className="hero-backdrop-img"
        />
        <div className="hero-scrim" />
        <div className="hero-content">
          <div className="hero-eyebrow">Cosmere RPG • Mistborn Character Builder &amp; Sheet</div>
          <h1 className="hero-title">Forge Your Scadrian Legend</h1>
          <p className="hero-subtitle">
            Build any Mistborn RPG character from Level 1 to 20 with zero prior rules knowledge.
            Track Allomancy vials, Feruchemical metalminds, Plot Dice, and level-ups right at the
            table — on desktop, phone, or iPhone Duo. No account required.
          </p>
          <div className="flex-row" style={{ gap: '0.65rem' }}>
            <Link href="/builder" id="hero-cta-create" className="btn btn-primary btn-lg">
              <Plus size={18} /> Forge New Character
            </Link>
            <button
              type="button"
              id="hero-cta-rules"
              className="btn btn-lg"
              style={{
                background: 'hsla(216 20% 14% / 0.78)',
                color: 'hsl(38 24% 94%)',
                borderColor: 'hsla(38 28% 72% / 0.3)',
              }}
              onClick={() => openGlossaryAt('')}
            >
              <BookOpen size={17} /> New to Mistborn? Read Guide
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'hsl(35 16% 80%)' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} /> Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={handleImportJson}
            />
          </div>
        </div>
      </section>

      {statusNotice && (
        <div className="teach-box">
          <Sparkles size={16} className="teach-box-icon" />
          <span className="text-sm">{statusNotice}</span>
        </div>
      )}

      {/* MULTI-SETTING COSMERE WORLDS BAR */}
      <section className="panel panel-compact flex-between">
        <div className="flex-row" style={{ gap: '0.45rem' }}>
          <Globe size={16} className="text-brass" />
          <strong className="text-xs" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Cosmere Worlds:
          </strong>
          <button
            type="button"
            className={`btn btn-sm ${worldFilter === 'all' ? 'btn-active' : 'btn-ghost'}`}
            onClick={() => setWorldFilter('all')}
          >
            All Worlds ({characters.length})
          </button>
          {COSMERE_SETTINGS.map((setting) => {
            const count = characters.filter((c) => c.settingId === setting.id).length;
            const locked = setting.status === 'coming_soon';
            return (
              <button
                key={setting.id}
                type="button"
                disabled={locked}
                className={`btn btn-sm ${worldFilter === setting.id ? 'btn-active' : 'btn-ghost'}`}
                onClick={() => setWorldFilter(setting.id)}
                title={setting.description}
              >
                {setting.name} ({setting.worldName})
                {locked ? (
                  <span className="tag" style={{ fontSize: '0.64rem', padding: '0.06rem 0.35rem' }}>
                    Soon
                  </span>
                ) : (
                  ` (${count})`
                )}
              </button>
            );
          })}
        </div>

        <div className="text-xs text-muted flex-row">
          {isSignedIn ? (
            <>
              <Cloud size={14} className="text-brass" /> Cloud Sync Active
            </>
          ) : (
            <span>Saved locally in browser • Share anywhere with 1-click links</span>
          )}
        </div>
      </section>

      {/* SAVED CHARACTER ROSTER */}
      <section className="stack-md">
        <div className="flex-between">
          <div>
            <h2 style={{ fontSize: '1.3rem' }}>Your Character Roster</h2>
            <p className="text-xs text-secondary">
              Launch any character into the live tabletop play sheet, level them up, export a
              printable 2-page PDF, or share with your GM.
            </p>
          </div>
          <Link href="/builder" className="btn btn-primary btn-sm">
            <Plus size={14} /> New Character
          </Link>
        </div>

        {!hydrated ? (
          <div className="panel text-sm text-muted">Loading your Scadrian roster…</div>
        ) : visibleCharacters.length === 0 ? (
          <div className="panel stack-sm" style={{ textAlign: 'center', paddingBlock: '2.25rem' }}>
            <h3 style={{ fontSize: '1.15rem' }}>No characters forged yet</h3>
            <p className="text-sm text-secondary" style={{ maxWidth: 520, marginInline: 'auto' }}>
              Start the step-by-step guided builder (designed for total beginners and veterans alike)
              or jump straight in with one of the ready-to-play Mistborn archetypes below!
            </p>
            <div className="flex-row" style={{ justifyContent: 'center', marginTop: '0.35rem' }}>
              <Link href="/builder" className="btn btn-primary">
                <Plus size={16} /> Build From Scratch
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid-3">
            {visibleCharacters.map((char) => {
              const stats = computeDerivedStats(char);
              const ancestry =
                MISTBORN_ANCESTRIES.find((a) => a.id === char.ancestryId)?.name ?? 'Human';
              const pathName =
                MISTBORN_HEROIC_PATHS.find((p) => p.id === char.startingPathId)?.name ??
                MISTBORN_METALBORN_PATHS.find((p) => p.id === char.startingPathId)?.name ??
                char.startingPathId;
              const eraShort =
                char.era === 'era1' ? 'Era 1' : char.era === 'era2' ? 'Era 2' : 'Open';

              return (
                <article key={char.id} className="roster-card">
                  <div className="stack-xs">
                    <div className="flex-between">
                      <Link
                        href={`/character/${char.id}`}
                        style={{ fontSize: '1.12rem', fontWeight: 700 }}
                        className="font-display"
                      >
                        {char.name || 'Unnamed Scadrian Hero'}
                      </Link>
                      <span className="tag tag-brass font-mono">Lv {char.level}</span>
                    </div>

                    <div className="text-xs text-secondary">
                      {ancestry} • <strong>{pathName}</strong> • {eraShort}
                    </div>

                    {char.concept && (
                      <p className="text-xs text-muted" style={{ lineHeight: 1.4 }}>
                        {char.concept}
                      </p>
                    )}

                    {/* Metals Preview */}
                    {(char.allomanticMetals.length > 0 || char.feruchemicalMetals.length > 0) && (
                      <div className="flex-row" style={{ gap: '0.3rem', marginTop: '0.2rem' }}>
                        {char.allomanticMetals.slice(0, 4).map((m) => (
                          <span key={`a_${m}`} className="tag tag-physical" style={{ fontSize: '0.68rem' }}>
                            <Flame size={10} /> {METALS_MAP[m]?.name ?? m}
                          </span>
                        ))}
                        {char.allomanticMetals.length > 4 && (
                          <span className="tag" style={{ fontSize: '0.68rem' }}>
                            +{char.allomanticMetals.length - 4} more
                          </span>
                        )}
                        {char.feruchemicalMetals.slice(0, 3).map((m) => (
                          <span key={`f_${m}`} className="tag tag-cognitive" style={{ fontSize: '0.68rem' }}>
                            <Sparkles size={10} /> {METALS_MAP[m]?.name ?? m}
                          </span>
                        ))}
                        {char.feruchemicalMetals.length > 3 && (
                          <span className="tag" style={{ fontSize: '0.68rem' }}>
                            +{char.feruchemicalMetals.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Compact Stat Strip */}
                    <div
                      className="panel-recessed flex-between font-mono text-xs"
                      style={{ padding: '0.45rem 0.65rem', marginTop: '0.25rem' }}
                    >
                      <span>
                        HP <strong>{char.live.currentHealth}/{stats.maxHealth}</strong>
                      </span>
                      <span>
                        Foc <strong>{char.live.currentFocus}/{stats.maxFocus}</strong>
                      </span>
                      <span>
                        Def <strong>{stats.physicalDefense}/{stats.cognitiveDefense}/{stats.spiritualDefense}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex-between" style={{ gap: '0.35rem', paddingTop: '0.25rem' }}>
                    <Link
                      href={`/character/${char.id}`}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <Play size={13} /> Play Sheet
                    </Link>
                    <Link
                      href={`/builder?id=${char.id}`}
                      className="btn btn-sm btn-icon"
                      title="Edit in Builder"
                      aria-label={`Edit ${char.name}`}
                    >
                      <Edit3 size={14} />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-sm btn-icon"
                      onClick={() => setShareTarget(char)}
                      title="Share Read-Only Link"
                      aria-label={`Share ${char.name}`}
                    >
                      <Share2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-icon"
                      onClick={() => downloadCharacterPdf(char)}
                      title="Download Printable PDF"
                      aria-label={`Download PDF for ${char.name}`}
                    >
                      <Download size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-icon btn-ghost"
                      onClick={() => void handleDuplicate(char)}
                      title="Duplicate Character"
                      aria-label={`Duplicate ${char.name}`}
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-icon btn-ghost"
                      onClick={() => void handleDelete(char)}
                      title="Delete Character"
                      aria-label={`Delete ${char.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* BEGINNER QUICK-START ARCHETYPES */}
      <section className="stack-md">
        <div className="flex-between">
          <div className="flex-row">
            <Wand2 size={18} className="text-brass" />
            <div>
              <h2 style={{ fontSize: '1.25rem' }}>Instant Playable Mistborn Archetypes</h2>
              <p className="text-xs text-secondary">
                Want to see how a finished character sheet works right away? Spawn an iconic Era 1
                or Era 2 hero in 1 click!
              </p>
            </div>
          </div>
        </div>

        <div className="grid-3">
          {MISTBORN_QUICK_ARCHETYPES.map((arch) => (
            <div key={arch.id} className="panel stack-sm" style={{ justifyContent: 'space-between' }}>
              <div className="stack-xs">
                <div className="flex-between">
                  <strong style={{ fontSize: '0.98rem' }}>{arch.name}</strong>
                  <span className="tag tag-brass">
                    {arch.era === 'era1' ? 'Era 1' : 'Era 2'}
                  </span>
                </div>
                <span className="text-xs text-brass" style={{ fontWeight: 600 }}>
                  {arch.subtitle}
                </span>
                <p className="text-xs text-secondary">{arch.playstyleSummary}</p>
              </div>
              <div className="flex-row" style={{ gap: '0.4rem', paddingTop: '0.25rem' }}>
                <button
                  type="button"
                  id={`quickstart-play-${arch.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => void handleQuickStart(arch, 'play')}
                >
                  <Play size={13} /> Play Now
                </button>
                <button
                  type="button"
                  id={`quickstart-edit-${arch.id}`}
                  className="btn btn-sm"
                  onClick={() => void handleQuickStart(arch, 'edit')}
                >
                  <Edit3 size={13} /> Customize
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {shareTarget && (
        <ShareModal character={shareTarget} onClose={() => setShareTarget(null)} />
      )}
    </div>
  );
}
