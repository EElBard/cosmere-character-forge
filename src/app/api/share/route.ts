import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { auth } from '@clerk/nextjs/server';
import { getDb } from '@/db';
import { characters } from '@/db/schema';
import { isClerkServerEnabled } from '@/lib/clerkConfig';
import type { Character } from '@/rules/core/types';

export async function POST(req: NextRequest) {
  const db = getDb();
  if (!db) {
    return NextResponse.json({ persisted: false, reason: 'database_not_configured' });
  }

  try {
    const body = (await req.json()) as { character?: Character };
    const character = body.character;
    if (!character || !character.id) {
      return NextResponse.json({ error: 'Invalid character' }, { status: 400 });
    }

    let userId: string | null = null;
    if (isClerkServerEnabled()) {
      try {
        const session = await auth();
        userId = session.userId ?? null;
      } catch {
        userId = null;
      }
    }

    const slug = character.shareSlug || nanoid(10);
    const now = new Date();
    const publicSnapshot: Character = {
      ...character,
      shareSlug: slug,
      isPublic: true,
      ownerId: undefined,
      updatedAt: now.toISOString(),
    };

    const rowId = userId ? character.id : `share_${slug}`;
    await db
      .insert(characters)
      .values({
        id: rowId,
        userId,
        settingId: publicSnapshot.settingId || 'mistborn',
        name: publicSnapshot.name || 'Unnamed Hero',
        level: publicSnapshot.level || 1,
        shareSlug: slug,
        isPublic: true,
        data: publicSnapshot,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: characters.id,
        set: {
          name: publicSnapshot.name || 'Unnamed Hero',
          level: publicSnapshot.level || 1,
          shareSlug: slug,
          isPublic: true,
          data: publicSnapshot,
          updatedAt: now,
        },
      });

    return NextResponse.json({ persisted: true, slug });
  } catch (err) {
    console.error('POST /api/share error:', err);
    return NextResponse.json({ persisted: false }, { status: 200 });
  }
}
