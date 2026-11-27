import { NextRequest, NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';
import { getDb } from '@/db';
import { characters } from '@/db/schema';
import { isClerkServerEnabled } from '@/lib/clerkConfig';
import type { Character } from '@/rules/core/types';

async function getOptionalUserId(): Promise<string | null> {
  if (!isClerkServerEnabled()) return null;
  try {
    const session = await auth();
    return session.userId ?? null;
  } catch {
    return null;
  }
}

export async function GET() {
  const db = getDb();
  const userId = await getOptionalUserId();

  if (!db || !userId) {
    return NextResponse.json({
      characters: [],
      cloudEnabled: Boolean(db),
      authenticated: Boolean(userId),
    });
  }

  try {
    const rows = await db
      .select()
      .from(characters)
      .where(eq(characters.userId, userId))
      .orderBy(desc(characters.updatedAt));

    return NextResponse.json({
      characters: rows.map((r) => ({
        ...r.data,
        shareSlug: r.shareSlug ?? r.data.shareSlug,
        isPublic: r.isPublic,
        ownerId: r.userId ?? undefined,
      })),
      cloudEnabled: true,
      authenticated: true,
    });
  } catch (err) {
    console.error('GET /api/characters error:', err);
    return NextResponse.json(
      { error: 'Failed to load cloud characters' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const db = getDb();
  const userId = await getOptionalUserId();

  if (!db || !userId) {
    return NextResponse.json(
      { synced: false, reason: !db ? 'database_not_configured' : 'unauthenticated' },
      { status: 200 }
    );
  }

  try {
    const body = (await req.json()) as { character?: Character };
    const character = body.character;
    if (!character || !character.id) {
      return NextResponse.json({ error: 'Invalid character payload' }, { status: 400 });
    }

    const now = new Date();
    const payload: Character = {
      ...character,
      ownerId: userId,
      updatedAt: now.toISOString(),
    };

    await db
      .insert(characters)
      .values({
        id: payload.id,
        userId,
        settingId: payload.settingId || 'mistborn',
        name: payload.name || 'Unnamed Hero',
        level: payload.level || 1,
        shareSlug: payload.shareSlug ?? null,
        isPublic: Boolean(payload.isPublic),
        data: payload,
        createdAt: new Date(payload.createdAt || now),
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: characters.id,
        set: {
          name: payload.name || 'Unnamed Hero',
          level: payload.level || 1,
          settingId: payload.settingId || 'mistborn',
          isPublic: Boolean(payload.isPublic),
          data: payload,
          updatedAt: now,
        },
      });

    return NextResponse.json({ synced: true, id: payload.id });
  } catch (err) {
    console.error('POST /api/characters error:', err);
    return NextResponse.json({ error: 'Failed to save character' }, { status: 500 });
  }
}
