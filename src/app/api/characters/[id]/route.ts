import { NextRequest, NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';
import { getDb } from '@/db';
import { characters } from '@/db/schema';
import { isClerkServerEnabled } from '@/lib/clerkConfig';

async function getOptionalUserId(): Promise<string | null> {
  if (!isClerkServerEnabled()) return null;
  try {
    const session = await auth();
    return session.userId ?? null;
  } catch {
    return null;
  }
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = getDb();
  const userId = await getOptionalUserId();
  if (!db || !userId) {
    return NextResponse.json({ character: null }, { status: 404 });
  }

  const rows = await db
    .select()
    .from(characters)
    .where(and(eq(characters.id, id), eq(characters.userId, userId)))
    .limit(1);

  if (!rows.length) {
    return NextResponse.json({ character: null }, { status: 404 });
  }
  return NextResponse.json({ character: rows[0].data });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = getDb();
  const userId = await getOptionalUserId();
  if (!db || !userId) {
    return NextResponse.json({ deleted: false }, { status: 200 });
  }

  await db
    .delete(characters)
    .where(and(eq(characters.id, id), eq(characters.userId, userId)));

  return NextResponse.json({ deleted: true });
}
