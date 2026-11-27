import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { characters } from '@/db/schema';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = getDb();
  if (!db) {
    return NextResponse.json({ character: null }, { status: 404 });
  }

  const rows = await db
    .select()
    .from(characters)
    .where(eq(characters.shareSlug, slug))
    .limit(1);

  if (!rows.length || !rows[0].isPublic) {
    return NextResponse.json({ character: null }, { status: 404 });
  }

  return NextResponse.json({ character: rows[0].data });
}
