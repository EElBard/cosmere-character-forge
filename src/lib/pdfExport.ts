import { jsPDF } from 'jspdf';
import type { Character } from '@/rules/core/types';
import {
  computeDerivedStats,
  getSkillModifier,
  KANDRA_BLESSINGS,
  SINGER_FORMS,
} from '@/rules/core/rules';
import {
  SKILLS_BY_REALM,
  INVESTED_SKILLS,
  SURGE_SKILLS,
  type SkillDefinition,
} from '@/rules/core/skills';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import { MISTBORN_METALBORN_PATHS } from '@/rules/settings/mistborn';
import { RADIANT_ORDERS_MAP, SURGES_MAP } from '@/rules/settings/stormlight';
import {
  getAncestryName,
  getEraLabel,
  getSetting,
  getStartingPathLabel,
  getTalentById,
  getUnlockedSurgesForCharacter,
} from '@/rules/settings/registry';

// ============================================================================
// Vector 2-Page Tabletop Printable PDF Exporter (US Letter)
// Styled after official Cosmere RPG 3-Column Physical / Cognitive / Spiritual sheet
// Supports both Mistborn (Scadrial) and The Stormlight Archive (Roshar)
// ============================================================================

export function downloadCharacterPdf(character: Character): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const stats = computeDerivedStats(character);
  const W = doc.internal.pageSize.getWidth(); // 612pt
  const H = doc.internal.pageSize.getHeight(); // 792pt
  const M = 32; // Margin
  const CW = W - M * 2; // 548pt

  // Ink palette — clean printer-friendly charcoal + copper brass accent
  const INK: [number, number, number] = [26, 29, 36];
  const MUTED: [number, number, number] = [95, 100, 112];
  const BRASS: [number, number, number] = [156, 102, 31];
  const BORDER: [number, number, number] = [196, 186, 170];
  const TINT: [number, number, number] = [247, 244, 238];

  const isStormlight = character.settingId === 'stormlight';
  const setting = getSetting(character.settingId);
  const ancestryName = getAncestryName(character);
  const pathDisplay = getStartingPathLabel(character);
  const eraLabel = getEraLabel(character);
  const metalbornName = character.metalbornPathId
    ? MISTBORN_METALBORN_PATHS.find((p) => p.id === character.metalbornPathId)?.name
    : null;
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

  const drawBox = (x: number, y: number, w: number, h: number, fill = false) => {
    if (fill) {
      doc.setFillColor(...TINT);
      doc.rect(x, y, w, h, 'F');
    }
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.75);
    doc.rect(x, y, w, h, 'S');
  };

  const drawSectionHeader = (title: string, x: number, y: number, w: number) => {
    doc.setFillColor(...INK);
    doc.rect(x, y, w, 16, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 252, 246);
    doc.text(title.toUpperCase(), x + 6, y + 11);
    doc.setTextColor(...INK);
  };

  // ==========================================================================
  // PAGE 1 — CORE CHARACTER SHEET (3-REALM LAYOUT)
  // ==========================================================================
  // Top Banner
  drawBox(M, M, CW, 56, true);
  doc.setFillColor(...BRASS);
  doc.rect(M, M, 5, 56, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...INK);
  doc.text(
    character.name || (isStormlight ? 'Unnamed Rosharan Hero' : 'Unnamed Scadrian Hero'),
    M + 14,
    M + 22
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  const subtitleParts = [
    `Level ${character.level} (Tier ${stats.tier})`,
    ancestryName,
    pathDisplay,
    eraLabel,
  ];
  doc.text(subtitleParts.join('  •  '), M + 14, M + 36);
  if (character.concept || character.playerName) {
    doc.text(
      [
        character.concept ? `Concept: ${character.concept}` : null,
        character.playerName ? `Player: ${character.playerName}` : null,
        character.pronouns ? `(${character.pronouns})` : null,
      ]
        .filter(Boolean)
        .join('  |  '),
      M + 14,
      M + 48
    );
  }

  // Level badge on right
  doc.setDrawColor(...BRASS);
  doc.setLineWidth(1.2);
  doc.rect(M + CW - 54, M + 8, 44, 40, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...BRASS);
  doc.text('LEVEL', M + CW - 32, M + 20, { align: 'center' });
  doc.setFontSize(18);
  doc.setTextColor(...INK);
  doc.text(String(character.level), M + CW - 32, M + 40, { align: 'center' });

  // Resource Bar: Health, Focus, Investiture, Deflect
  let y = M + 64;
  const resW = (CW - 18) / 4;
  const resources = [
    {
      label: 'HEALTH',
      value: `${character.live.currentHealth} / ${stats.maxHealth}`,
      sub: '10+STR + Tier Gains',
    },
    {
      label: 'FOCUS',
      value: `${character.live.currentFocus} / ${stats.maxFocus}`,
      sub: '2 + Willpower',
    },
    {
      label: 'INVESTITURE',
      value: stats.hasInvestiture
        ? `${character.live.currentInvestiture} / ${stats.maxInvestiture}`
        : '—',
      sub: stats.hasInvestiture
        ? isStormlight
          ? `Stormlight • Spheres: ${character.live.infusedSpheres ?? 0}`
          : `Limit ${stats.metallicArtLimit} • ${stats.metallicArtRange} ft.`
        : isStormlight
        ? 'Non-Invested'
        : 'Non-Metalborn',
    },
    {
      label: 'DEFLECT',
      value: String(stats.deflect),
      sub:
        hasShardplate && character.shardplate?.equipped
          ? 'Shardplate Active'
          : 'Reduces Impact/Keen/Energy',
    },
  ];
  resources.forEach((r, idx) => {
    const rx = M + idx * (resW + 6);
    drawBox(rx, y, resW, 42, true);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...BRASS);
    doc.text(r.label, rx + resW / 2, y + 12, { align: 'center' });
    doc.setFontSize(14);
    doc.setTextColor(...INK);
    doc.text(r.value, rx + resW / 2, y + 28, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(r.sub, rx + resW / 2, y + 38, { align: 'center' });
  });

  // 3-Column Realm Section (Physical | Cognitive | Spiritual)
  y += 50;
  const colW = (CW - 16) / 3;
  const getExtraSkillsForRealm = (realmKey: 'physical' | 'cognitive' | 'spiritual'): SkillDefinition[] => {
    const extras: SkillDefinition[] = [];
    if (realmKey === 'cognitive') {
      if (character.allomanticMetals.length > 0 || (character.skills.allomancy ?? 0) > 0) {
        extras.push(INVESTED_SKILLS.allomancy);
      }
      if (character.feruchemicalMetals.length > 0 || (character.skills.feruchemy ?? 0) > 0) {
        extras.push(INVESTED_SKILLS.feruchemy);
      }
    }
    for (const sId of unlockedSurges) {
      const surgeSkill = SURGE_SKILLS[sId];
      if (surgeSkill && surgeSkill.realm === realmKey) {
        extras.push(surgeSkill);
      }
    }
    return extras;
  };

  const realms: {
    key: 'physical' | 'cognitive' | 'spiritual';
    title: string;
    defense: number;
    attrs: {
      label: string;
      key: 'strength' | 'speed' | 'intellect' | 'willpower' | 'awareness' | 'presence';
    }[];
  }[] = [
    {
      key: 'physical',
      title: 'Physical Realm',
      defense: stats.physicalDefense,
      attrs: [
        { label: 'STRENGTH', key: 'strength' },
        { label: 'SPEED', key: 'speed' },
      ],
    },
    {
      key: 'cognitive',
      title: 'Cognitive Realm',
      defense: stats.cognitiveDefense,
      attrs: [
        { label: 'INTELLECT', key: 'intellect' },
        { label: 'WILLPOWER', key: 'willpower' },
      ],
    },
    {
      key: 'spiritual',
      title: 'Spiritual Realm',
      defense: stats.spiritualDefense,
      attrs: [
        { label: 'AWARENESS', key: 'awareness' },
        { label: 'PRESENCE', key: 'presence' },
      ],
    },
  ];

  const colHeight = 224;
  realms.forEach((realm, idx) => {
    const cx = M + idx * (colW + 8);
    drawBox(cx, y, colW, colHeight, false);
    drawSectionHeader(realm.title, cx, y, colW);

    // Attributes + Defense triad
    const subY = y + 20;
    const third = colW / 3;

    // Attr 1
    const a1Val = stats.effectiveAttributes[realm.attrs[0].key];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(realm.attrs[0].label, cx + third * 0.5, subY + 8, { align: 'center' });
    doc.setFontSize(14);
    doc.setTextColor(...INK);
    doc.text(String(a1Val), cx + third * 0.5, subY + 24, { align: 'center' });

    // Defense center shield box
    doc.setFillColor(...TINT);
    doc.setDrawColor(...BRASS);
    doc.rect(cx + third + 4, subY, third - 8, 30, 'FD');
    doc.setFontSize(6);
    doc.setTextColor(...BRASS);
    doc.text('DEFENSE', cx + third * 1.5, subY + 8, { align: 'center' });
    doc.setFontSize(14);
    doc.setTextColor(...INK);
    doc.text(String(realm.defense), cx + third * 1.5, subY + 24, { align: 'center' });

    // Attr 2
    const a2Val = stats.effectiveAttributes[realm.attrs[1].key];
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(realm.attrs[1].label, cx + third * 2.5, subY + 8, { align: 'center' });
    doc.setFontSize(14);
    doc.setTextColor(...INK);
    doc.text(String(a2Val), cx + third * 2.5, subY + 24, { align: 'center' });

    // Divider
    doc.setDrawColor(...BORDER);
    doc.line(cx + 6, subY + 35, cx + colW - 6, subY + 35);

    // Skills List (includes unlocked Surges / Metallic Arts)
    const skillDefs = [...SKILLS_BY_REALM[realm.key], ...getExtraSkillsForRealm(realm.key)];
    const rowStep = skillDefs.length >= 9 ? 16 : skillDefs.length === 8 ? 17.5 : 19;
    let sy = subY + 47;
    skillDefs.forEach((sk) => {
      const mod = getSkillModifier(character, sk.id, stats);
      doc.setFont('helvetica', mod.rank > 0 || sk.isInvested ? 'bold' : 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(
        sk.isInvested ? BRASS[0] : INK[0],
        sk.isInvested ? BRASS[1] : INK[1],
        sk.isInvested ? BRASS[2] : INK[2]
      );
      const sign = mod.total >= 0 ? `+${mod.total}` : String(mod.total);
      doc.text(sign, cx + 10, sy);
      doc.text(`${sk.name} (${sk.attributeShort})`, cx + 30, sy);

      // Rank bubbles (5 dots)
      for (let b = 0; b < 5; b++) {
        const bx = cx + colW - 44 + b * 8;
        const filled = b < mod.rank + mod.eruditionBonus;
        doc.setDrawColor(...(filled ? BRASS : BORDER));
        if (filled) {
          doc.setFillColor(...BRASS);
          doc.circle(bx, sy - 2.5, 2.2, 'FD');
        } else {
          doc.circle(bx, sy - 2.5, 2.2, 'S');
        }
      }
      sy += rowStep;
    });
  });

  // Derived Secondary Stats Row
  y += colHeight + 8;
  const derivedBoxes = [
    { label: 'MOVEMENT', val: `${stats.movementRate} ft.` },
    { label: 'RECOVERY DIE', val: stats.recoveryDie },
    { label: 'SENSES RANGE', val: stats.sensesRange },
    { label: 'LIFT / CARRY', val: `${stats.liftingCapacity} / ${stats.carryingCapacity}` },
    { label: 'UNARMED', val: stats.unarmedDamage },
  ];
  const dW = (CW - 16) / 5;
  derivedBoxes.forEach((d, idx) => {
    const dx = M + idx * (dW + 4);
    drawBox(dx, y, dW, 34, true);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...MUTED);
    doc.text(d.label, dx + dW / 2, y + 11, { align: 'center' });
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(d.val, dx + dW / 2, y + 25, { align: 'center' });
  });

  // Bottom Half of Page 1: Left = Weapons & Expertises, Right = Key Talents
  y += 42;
  const bottomH = H - M - y - 16;
  const leftW = CW * 0.48;
  const rightW = CW - leftW - 10;

  // Weapons Box
  const weaponsH = Math.min(145, bottomH * 0.48);
  drawBox(M, y, leftW, weaponsH, false);
  drawSectionHeader('Weapons & Attacks', M, y, leftW);
  let wy = y + 28;
  const printedWeapons = [...character.weapons];
  if (
    hasShardblade &&
    !printedWeapons.some((w) => w.name.toLowerCase().includes('shardblade'))
  ) {
    const bestSkill =
      getSkillModifier(character, 'heavy_weaponry', stats).total >=
      getSkillModifier(character, 'light_weaponry', stats).total
        ? 'heavy_weaponry'
        : 'light_weaponry';
    printedWeapons.unshift({
      id: 'virtual_shardblade',
      name:
        character.shardblade?.type === 'radiant' || ideal >= 3
          ? `Radiant Shardblade (${character.shardblade?.form ?? 'Longsword'})`
          : 'Deadeye Shardblade',
      skill: bestSkill,
      damageDie: '2d8',
      damageType: 'spirit',
      range: 'Melee',
      traits: ['Ignores non-Shard Deflect'],
      equipped: true,
    });
  }
  const weaponsToShow = printedWeapons.slice(0, 5);
  if (weaponsToShow.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(
      `Unarmed Attack: +${getSkillModifier(character, 'athletics', stats).total} vs Physical (${stats.unarmedDamage})`,
      M + 8,
      wy
    );
  } else {
    weaponsToShow.forEach((w) => {
      if (wy > y + weaponsH - 12) return;
      const mod = getSkillModifier(character, w.skill, stats).total;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...INK);
      doc.text(`${w.name}`, M + 8, wy);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...BRASS);
      doc.text(`+${mod}  |  ${w.damageDie}+${mod} ${w.damageType}`, M + leftW - 8, wy, {
        align: 'right',
      });
      doc.setFontSize(7);
      doc.setTextColor(...MUTED);
      doc.text(
        `${w.range} • ${w.traits.join(', ')}${w.expertTrait ? ` • Expert: ${w.expertTrait}` : ''}`,
        M + 8,
        wy + 9
      );
      wy += 22;
    });
  }

  // Expertises & Ancestry Traits Box
  const expY = y + weaponsH + 8;
  const expH = bottomH - weaponsH - 8;
  drawBox(M, expY, leftW, expH, false);
  drawSectionHeader('Cultural, Ancestry & Trained Expertises', M, expY, leftW);
  const ey = expY + 28;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...INK);
  const allExp = [
    ...character.culturalExpertises.map((c) => `[Cultural] ${c}`),
    ...character.expertises.map((e) => `[${e.category}] ${e.name}`),
  ];
  if (character.ancestryId === 'kandra' && character.kandraBlessing) {
    allExp.unshift(`[Kandra] ${KANDRA_BLESSINGS[character.kandraBlessing].name}`);
  }
  if (activeSingerForm) {
    allExp.unshift(`[Singer Form] ${activeSingerForm.name}`);
  }
  if (radiantOrder) {
    allExp.unshift(
      `[Radiant] ${radiantOrder.name.replace(' (GM-Approved)', '')} (Ideal ${ideal})`
    );
  }
  const expWrapped = doc.splitTextToSize(
    allExp.length ? allExp.join('  •  ') : 'No expertises recorded yet.',
    leftW - 16
  );
  doc.text(expWrapped.slice(0, 10), M + 8, ey);

  // Right Box: Talents & Abilities Summary
  const rx = M + leftW + 10;
  drawBox(rx, y, rightW, bottomH, false);
  drawSectionHeader('Active Talents & Abilities', rx, y, rightW);
  let ty = y + 28;
  character.talents.slice(0, 11).forEach((tid) => {
    const t = getTalentById(tid, character.settingId);
    if (!t || ty > y + bottomH - 18) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(`${t.name} [${t.actionCost}]`, rx + 8, ty);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    const lines = doc.splitTextToSize(t.summary, rightW - 16);
    doc.text(lines.slice(0, 2), rx + 8, ty + 10);
    ty += 12 + Math.min(2, lines.length) * 9 + 4;
  });

  // Footer Page 1
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED);
  doc.text(
    `Cosmere Character Forge — ${isStormlight ? 'Stormlight Archive Campaign Setting' : 'Mistborn Campaign Setting'} (Page 1 of 2)`,
    M,
    H - 14
  );
  doc.text('Plot Die: 1=C(+2) | 2=C(+4) | 3-4=Blank | 5-6=Opportunity(O)', W - M, H - 14, {
    align: 'right',
  });

  // ==========================================================================
  // PAGE 2 — POWERS (SURGES/SHARDS OR METALLIC ARTS), EQUIPMENT, GOALS & STORY
  // ==========================================================================
  doc.addPage();
  let y2 = M;

  const hasStormlightPowers =
    Boolean(radiantOrder) ||
    unlockedSurges.length > 0 ||
    character.ancestryId === 'singer' ||
    hasShardblade ||
    hasShardplate ||
    fabrials.length > 0;

  const hasMetals =
    character.allomanticMetals.length > 0 ||
    character.feruchemicalMetals.length > 0 ||
    character.hemalurgicSpikes.length > 0 ||
    character.medallions.length > 0;

  const dualWorlds = hasStormlightPowers && hasMetals;

  // Stormlight Powers Section
  if (hasStormlightPowers) {
    const slBoxH = dualWorlds ? 150 : 250;
    drawBox(M, y2, CW, slBoxH, false);
    const slTitle = radiantOrder
      ? `Knights Radiant & Roshar Powers — ${radiantOrder.name.replace(' (GM-Approved)', '')} (Ideal ${ideal})`
      : 'Roshar Powers — Singer Forms, Shardgear & Fabrials';
    drawSectionHeader(slTitle, M, y2, CW);

    let sy2 = y2 + 27;
    if (radiantOrder) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...BRASS);
      const sprenLabel = character.sprenName
        ? `${character.sprenName} (${character.sprenType || radiantOrder.sprenType})`
        : radiantOrder.sprenType;
      doc.text(
        `SPREN: ${sprenLabel}${character.enlightenedSpren ? ' [Enlightened]' : ''}  •  INFUSED SPHERES: ${character.live.infusedSpheres ?? 0}  •  REGENERATE: 1d6+WIL (1 Inv)`,
        M + 8,
        sy2
      );
      sy2 += 14;
    }

    if (unlockedSurges.length > 0) {
      unlockedSurges.forEach((sId) => {
        if (sy2 > y2 + slBoxH - 18) return;
        const s = SURGES_MAP[sId];
        const sk = SURGE_SKILLS[sId];
        if (!s || !sk) return;
        const mod = getSkillModifier(character, sId, stats).total;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(...INK);
        doc.text(
          `SURGE OF ${s.name.toUpperCase()} (${sk.attributeShort} ${mod >= 0 ? `+${mod}` : mod}) — ${s.tagline}`,
          M + 10,
          sy2
        );
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(...MUTED);
        const lines = doc.splitTextToSize(s.basicAction, CW - 24);
        doc.text(lines.slice(0, 2), M + 10, sy2 + 9);
        sy2 += 12 + Math.min(2, lines.length) * 9 + 3;
      });
    }

    if (character.ancestryId === 'singer' && sy2 < y2 + slBoxH - 22) {
      const knownNames = (character.knownSingerForms ?? ['dullform', 'mateform', 'workform'])
        .map((id) => SINGER_FORMS[id]?.name ?? id)
        .join(', ');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...BRASS);
      doc.text(
        `SINGER FORM: ${activeSingerForm?.name ?? 'Dullform'}  •  KNOWN: ${knownNames}`,
        M + 8,
        sy2
      );
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...MUTED);
      const formLines = doc.splitTextToSize(activeSingerForm?.shortBenefit ?? '', CW - 24);
      doc.text(formLines[0] ?? '', M + 10, sy2 + 9);
      sy2 += 22;
    }

    if ((hasShardblade || hasShardplate) && sy2 < y2 + slBoxH - 20) {
      const shardParts: string[] = [];
      if (hasShardblade) {
        shardParts.push(
          `${character.shardblade?.type === 'radiant' || ideal >= 3 ? 'Living' : 'Deadeye'} Shardblade (${character.shardblade?.form ?? 'Longsword'}, 2d8 spirit)`
        );
      }
      if (hasShardplate) {
        shardParts.push(
          `${character.shardplate?.type === 'radiant' || ideal >= 4 ? 'Living' : 'Deadeye'} Shardplate (Deflect 5, +2 STR/+2 SPD, ${character.shardplate?.charges ?? 4}/${character.shardplate?.maxCharges ?? 4} charges)`
        );
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...INK);
      doc.text(`SHARDGEAR: ${shardParts.join('  |  ')}`, M + 8, sy2);
      sy2 += 15;
    }

    if (fabrials.length > 0 && sy2 < y2 + slBoxH - 16) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...BRASS);
      doc.text('FABRIALS:', M + 8, sy2);
      sy2 += 11;
      fabrials.slice(0, 3).forEach((fab) => {
        if (sy2 > y2 + slBoxH - 10) return;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.3);
        doc.setTextColor(...INK);
        const line = `• ${fab.name} (${fab.fabrialType}, ${fab.charges}/${fab.maxCharges} chg): ${fab.effect}`;
        const wrapped = doc.splitTextToSize(line, CW - 20);
        doc.text(wrapped[0], M + 10, sy2);
        sy2 += 11;
      });
    }

    y2 += slBoxH + 10;
  }

  // Metallic Arts Section
  if (hasMetals) {
    const metalBoxH = dualWorlds ? 150 : 250;
    drawBox(M, y2, CW, metalBoxH, false);
    drawSectionHeader(
      `Metallic Arts — ${metalbornName ?? 'Invested Powers'}${stats.isCompounderEligible ? ' (Compounder Eligible!)' : ''}`,
      M,
      y2,
      CW
    );
    let my = y2 + 28;
    if (character.allomanticMetals.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...BRASS);
      doc.text(
        `ALLOMANCY (Skill +${getSkillModifier(character, 'allomancy', stats).total} WIL • Max Spend ${stats.metallicArtLimit} • Range ${stats.metallicArtRange} ft.)`,
        M + 8,
        my
      );
      my += 13;
      character.allomanticMetals.slice(0, 8).forEach((mId) => {
        const m = METALS_MAP[mId];
        if (!m || my > y2 + metalBoxH - 20) return;
        const unlocked = character.allomanticUnlockedMetals.includes(mId) || mId === 'atium';
        const vials = character.live.allomancyState?.[mId]?.vials ?? 2;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(...INK);
        doc.text(
          `${m.name} (${m.mistingName}) — ${unlocked ? 'Full' : 'Nascent'} • Vials: ${vials}`,
          M + 10,
          my
        );
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(...MUTED);
        const descLines = doc.splitTextToSize(
          unlocked ? m.allomancySummary : m.allomancyNascent,
          CW - 24
        );
        doc.text(descLines[0], M + 10, my + 9);
        my += 20;
      });
    }

    if (character.feruchemicalMetals.length > 0 && my < y2 + metalBoxH - 28) {
      my += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...BRASS);
      doc.text(
        `FERUCHEMY (Skill +${getSkillModifier(character, 'feruchemy', stats).total} INT • Active Metalminds)`,
        M + 8,
        my
      );
      my += 13;
      character.feruchemicalMetals.slice(0, 6).forEach((mId) => {
        const m = METALS_MAP[mId];
        if (!m || my > y2 + metalBoxH - 14) return;
        const mm = character.live.feruchemyState?.[mId];
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(...INK);
        doc.text(
          `${m.name} (${m.ferringName} — ${m.feruchemyTrait}) • Charges: ${mm?.charges ?? 0}/${mm?.maxCharges ?? 5}`,
          M + 10,
          my
        );
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(...MUTED);
        const descLines = doc.splitTextToSize(m.feruchemySummary, CW - 24);
        doc.text(descLines[0], M + 10, my + 9);
        my += 20;
      });
    }
    y2 += metalBoxH + 10;
  }

  // Equipment & Currency + Goals
  const midH = dualWorlds ? 175 : 210;
  const halfW = (CW - 10) / 2;

  // Left: Armor, Equipment & Currency
  drawBox(M, y2, halfW, midH, false);
  drawSectionHeader(
    `Armor, Gear & Currency (${character.currency.primary} ${setting.currencyPrimary}, ${character.currency.secondary} ${setting.currencySecondary})`,
    M,
    y2,
    halfW
  );
  let gy = y2 + 28;
  character.armor.forEach((a) => {
    if (gy > y2 + midH - 10) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(`${a.equipped ? '● ' : '○ '}${a.name} (Deflect ${a.deflect})`, M + 8, gy);
    gy += 12;
  });
  character.items.slice(0, 12).forEach((item) => {
    if (gy > y2 + midH - 10) return;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(`• ${item.name}${item.quantity > 1 ? ` ×${item.quantity}` : ''}`, M + 8, gy);
    gy += 12;
  });

  // Right: Purpose, Obstacle & Active Goals
  const gx = M + halfW + 10;
  drawBox(gx, y2, halfW, midH, false);
  drawSectionHeader('Purpose, Obstacle & Goals', gx, y2, halfW);
  let py = y2 + 28;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...BRASS);
  doc.text('PURPOSE:', gx + 8, py);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...INK);
  const pLines = doc.splitTextToSize(character.purpose || '—', halfW - 16);
  doc.text(pLines.slice(0, 2), gx + 8, py + 10);
  py += 12 + Math.min(2, pLines.length) * 10 + 6;

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BRASS);
  doc.text('OBSTACLE:', gx + 8, py);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...INK);
  const oLines = doc.splitTextToSize(character.obstacle || '—', halfW - 16);
  doc.text(oLines.slice(0, 2), gx + 8, py + 10);
  py += 12 + Math.min(2, oLines.length) * 10 + 8;

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...BRASS);
  doc.text('ACTIVE GOALS:', gx + 8, py);
  py += 12;
  character.goals.slice(0, 4).forEach((g) => {
    if (py > y2 + midH - 12) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(
      `[${g.completed ? 'DONE' : `${g.stepsCompleted}/${g.stepsTotal}`}] ${g.title}`,
      gx + 8,
      py
    );
    py += 12;
  });

  // Story, Appearance & Session Notes
  y2 += midH + 10;
  const storyH = Math.max(90, H - M - y2 - 16);
  drawBox(M, y2, CW, storyH, false);
  drawSectionHeader('Appearance, Backstory, Connections & Session Notes', M, y2, CW);
  let ny = y2 + 28;
  const storyBlocks = [
    { label: 'Appearance', text: character.appearance },
    { label: 'Personality', text: character.personality },
    { label: 'Connections & Allies', text: character.connections },
    { label: 'Backstory', text: character.backstory },
    { label: 'Session Notes', text: character.sessionNotes },
  ];
  storyBlocks.forEach((b) => {
    if (!b.text || ny > y2 + storyH - 16) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRASS);
    doc.text(`${b.label.toUpperCase()}:`, M + 8, ny);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...INK);
    const wrapped = doc.splitTextToSize(b.text, CW - 16);
    doc.text(wrapped.slice(0, 4), M + 8, ny + 10);
    ny += 14 + Math.min(4, wrapped.length) * 10 + 6;
  });

  // Footer Page 2
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED);
  doc.text(
    `Cosmere Character Forge — ${isStormlight ? 'Stormlight Archive Campaign Setting' : 'Mistborn Campaign Setting'} (Page 2 of 2)`,
    M,
    H - 14
  );
  doc.text(
    'Fast Turn: 2 Actions (First) • Slow Turn: 3 Actions (Second) • 1 Reaction/Round',
    W - M,
    H - 14,
    { align: 'right' }
  );

  const safeFileName = (
    character.name || (isStormlight ? 'stormlight-character' : 'mistborn-character')
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  doc.save(`${safeFileName}-lv${character.level}-sheet.pdf`);
}
