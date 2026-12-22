import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getSingleton, tryWriteSingleton } from '@/lib/cms/db';
import type { WorkPageSettings } from '@/lib/cms/types';
import { DEFAULT_WORK_PAGE, normalizeWorkPageSettings } from '@/lib/cms/work-page';

export async function GET(request: NextRequest) {
  const deny = await requireAdmin(request);
  if (deny) return deny;

  const stored = getSingleton<Partial<WorkPageSettings>>('work-page');
  return NextResponse.json(normalizeWorkPageSettings(stored ?? DEFAULT_WORK_PAGE));
}

export async function PUT(request: NextRequest) {
  const deny = await requireAdmin(request);
  if (deny) return deny;

  const body = (await request.json()) as Partial<WorkPageSettings>;
  const updated = normalizeWorkPageSettings(body);
  const w = tryWriteSingleton('work-page', updated);
  if (!w.ok) {
    return NextResponse.json({ error: w.error }, { status: 503 });
  }
  return NextResponse.json(updated);
}
