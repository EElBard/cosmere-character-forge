import { jsPDF } from 'jspdf';
import type { Character } from '@/rules/core/types';
import { computeDerivedStats, getSkillModifier, KANDRA_BLESSINGS } from '@/rules/core/rules';
import { SKILLS_BY_REALM, INVESTED_SKILLS } from '@/rules/core/skills';
import { METALS_MAP } from '@/rules/settings/mistborn/metals';
import { TALENTS_MAP, MISTBORN_ANCESTRIES, MISTBORN_HEROIC_PATHS, MISTBORN_METALBORN_PATHS } from '@/rules/settings/mistborn';

// ============================================================================
// Vector 2-Page Tabletop Printable PDF Exporter (US Letter)
// Styled after official Cosmere RPG 3-Column Physical / Cognitive / Spiritual sheet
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

  const ancestryName =
    MISTBORN_ANCESTRIES.find((a) => a.id === character.ancestryId)?.name ?? 'Human';
  const startPathName =
    MISTBORN_HEROIC_PATHS.find((p) => p.id === character.startingPathId)?.name ??
    MISTBORN_METALBORN_PATHS.find((p) => p.id === character.startingPathId)?.name ??
    character.startingPathId;
  const metalbornName = character.metalbornPathId
    ? MISTBORN_METALBORN_PATHS.find((p) => p.id === character.metalbornPathId)?.name
    : null;
  const eraLabel =
    character.era === 'era1'
      ? 'Era 1: The Final Empire'
      : character.era === 'era2'
      ? 'Era 2: Elendel Basin'
      : 'Open Scadrial';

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
  doc.text(character.name || 'Unnamed Scadrian Hero', M + 14, M + 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  const subtitleParts = [
    `Level ${character.level} (Tier ${stats.tier})`,
    ancestryName,
    metalbornName && metalbornName !== startPathName
      ? `${startPathName} / ${metalbornName}`
      : startPathName,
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
    { label: 'HEALTH', value: `${character.live.currentHealth} / ${stats.maxHealth}`, sub: '10+STR + Tier Gains' },
    { label: 'FOCUS', value: `${character.live.currentFocus} / ${stats.maxFocus}`, sub: '2 + Willpower' },
    {
      label: 'INVESTITURE',
      value: stats.hasInvestiture
        ? `${character.live.currentInvestiture} / ${stats.maxInvestiture}`
        : '—',
      sub: stats.hasInvestiture ? `Limit ${stats.metallicArtLimit} • ${stats.metallicArtRange} ft.` : 'Non-Metalborn',
    },
    { label: 'DEFLECT', value: String(stats.deflect), sub: 'Reduces Impact/Keen/Energy' },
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
  const realms: {
    key: 'physical' | 'cognitive' | 'spiritual';
    title: string;
    defense: number;
    attrs: { label: string; key: 'strength' | 'speed' | 'intellect' | 'willpower' | 'awareness' | 'presence' }[];
    extraSkills: ('allomancy' | 'feruchemy')[];
  }[] = [
    {
      key: 'physical',
      title: 'Physical Realm',
      defense: stats.physicalDefense,
      attrs: [
        { label: 'STRENGTH', key: 'strength' },
        { label: 'SPEED', key: 'speed' },
      ],
      extraSkills: [],
    },
    {
      key: 'cognitive',
      title: 'Cognitive Realm',
      defense: stats.cognitiveDefense,
      attrs: [
        { label: 'INTELLECT', key: 'intellect' },
        { label: 'WILLPOWER', key: 'willpower' },
      ],
      extraSkills: [
        ...(character.allomanticMetals.length > 0 || (character.skills.allomancy ?? 0) > 0
          ? (['allomancy'] as const)
          : []),
        ...(character.feruchemicalMetals.length > 0 || (character.skills.feruchemy ?? 0) > 0
          ? (['feruchemy'] as const)
          : []),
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
      extraSkills: [],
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

    // Skills List
    const skillDefs = [
      ...SKILLS_BY_REALM[realm.key],
      ...realm.extraSkills.map((id) => INVESTED_SKILLS[id]),
    ];
    let sy = subY + 48;
    skillDefs.forEach((sk) => {
      const mod = getSkillModifier(character, sk.id, stats);
      doc.setFont('helvetica', mod.rank > 0 ? 'bold' : 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(sk.isInvested ? BRASS[0] : INK[0], sk.isInvested ? BRASS[1] : INK[1], sk.isInvested ? BRASS[2] : INK[2]);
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
          doc.circle(bx, sy - 2.5, 2.3, 'FD');
        } else {
          doc.circle(bx, sy - 2.5, 2.3, 'S');
        }
      }
      sy += 19;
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

  // Bottom Half of Page 1: Left = Weapons & Expertises, Right = Key Talents & Quick Rules
  y += 42;
  const bottomH = H - M - y - 16;
  const leftW = CW * 0.48;
  const rightW = CW - leftW - 10;

  // Weapons Box
  const weaponsH = Math.min(145, bottomH * 0.48);
  drawBox(M, y, leftW, weaponsH, false);
  drawSectionHeader('Weapons & Attacks', M, y, leftW);
  let wy = y + 28;
  const weaponsToShow = character.weapons.slice(0, 5);
  if (weaponsToShow.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(`Unarmed Attack: +${getSkillModifier(character, 'athletics', stats).total} vs Physical (${stats.unarmedDamage})`, M + 8, wy);
  } else {
    weaponsToShow.forEach((w) => {
      const mod = getSkillModifier(character, w.skill, stats).total;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...INK);
      doc.text(`${w.name}`, M + 8, wy);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...BRASS);
      doc.text(`+${mod}  |  ${w.damageDie}+${mod} ${w.damageType}`, M + leftW - 8, wy, { align: 'right' });
      doc.setFontSize(7);
      doc.setTextColor(...MUTED);
      doc.text(`${w.range} • ${w.traits.join(', ')}${w.expertTrait ? ` • Expert: ${w.expertTrait}` : ''}`, M + 8, wy + 9);
      wy += 22;
    });
  }

  // Expertises & Conditions Box
  const expY = y + weaponsH + 8;
  const expH = bottomH - weaponsH - 8;
  drawBox(M, expY, leftW, expH, false);
  drawSectionHeader('Cultural & Trained Expertises', M, expY, leftW);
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
  const expWrapped = doc.splitTextToSize(
    allExp.length ? allExp.join('  •  ') : 'No expertises recorded yet.',
    leftW - 16
  );
  doc.text(expWrapped, M + 8, ey);

  // Right Box: Talents & Abilities Summary
  const rx = M + leftW + 10;
  drawBox(rx, y, rightW, bottomH, false);
  drawSectionHeader('Active Talents & Abilities', rx, y, rightW);
  let ty = y + 28;
  character.talents.slice(0, 10).forEach((tid) => {
    const t = TALENTS_MAP[tid];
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
  doc.text('Cosmere Character Forge — Mistborn Campaign Setting (Page 1 of 2)', M, H - 14);
  doc.text('Plot Die: 1=C(+2) | 2=C(+4) | 3-4=Blank | 5-6=Opportunity(O)', W - M, H - 14, { align: 'right' });

  // ==========================================================================
  // PAGE 2 — METALLIC ARTS, EQUIPMENT, GOALS & STORY
  // ==========================================================================
  doc.addPage();
  let y2 = M;

  // Metallic Arts Section
  const hasMetals =
    character.allomanticMetals.length > 0 ||
    character.feruchemicalMetals.length > 0 ||
    character.hemalurgicSpikes.length > 0 ||
    character.medallions.length > 0;

  if (hasMetals) {
    const metalBoxH = 250;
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
        doc.text(`${m.name} (${m.mistingName}) — ${unlocked ? 'Full' : 'Nascent'} • Vials: ${vials}`, M + 10, my);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(...MUTED);
        const descLines = doc.splitTextToSize(unlocked ? m.allomancySummary : m.allomancyNascent, CW - 24);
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
  const midH = 210;
  const halfW = (CW - 10) / 2;

  // Left: Armor, Equipment & Currency
  drawBox(M, y2, halfW, midH, false);
  drawSectionHeader(
    `Armor, Gear & Currency (${character.currency.primary} Boxings, ${character.currency.secondary} Clips)`,
    M,
    y2,
    halfW
  );
  let gy = y2 + 28;
  character.armor.forEach((a) => {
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
  const storyH = H - M - y2 - 16;
  drawBox(M, y2, CW, storyH, false);
  drawSectionHeader('Appearance, Backstory, Connections & Session Notes', M, y2, CW);
  let ny = y2 + 28;
  const storyBlocks = [
    { label: 'Appearance', text: character.appearance },
    { label: 'Personality', text: character.personality },
    { label: 'Connections & Crew', text: character.connections },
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
  doc.text('Cosmere Character Forge — Mistborn Campaign Setting (Page 2 of 2)', M, H - 14);
  doc.text('Fast Turn: 2 Actions (First) • Slow Turn: 3 Actions (Second) • 1 Reaction/Round', W - M, H - 14, {
    align: 'right',
  });

  const safeFileName = (character.name || 'mistborn-character')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  doc.save(`${safeFileName}-lv${character.level}-sheet.pdf`);
}
