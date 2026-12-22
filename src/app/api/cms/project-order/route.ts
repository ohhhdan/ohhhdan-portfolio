import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getCollection, tryWriteCollection } from '@/lib/cms/db';
import { applyProjectOrder } from '@/lib/cms/projects';
import type { Project } from '@/lib/cms/types';

export async function PUT(request: NextRequest) {
  const deny = await requireAdmin(request);
  if (deny) return deny;

  const body = (await request.json()) as { featuredIds?: unknown; earlierIds?: unknown };
  if (!Array.isArray(body.featuredIds) || !Array.isArray(body.earlierIds)) {
    return NextResponse.json({ error: 'featuredIds and earlierIds must be lists of project ids.' }, { status: 400 });
  }

  const featuredIds = body.featuredIds.map((id) => String(id));
  const earlierIds = body.earlierIds.map((id) => String(id));
  const projects = getCollection<Project>('projects');
  const ordered = applyProjectOrder(projects, featuredIds, earlierIds);
  const w = tryWriteCollection('projects', ordered);
  if (!w.ok) {
    return NextResponse.json({ error: w.error }, { status: 503 });
  }
  return NextResponse.json(ordered);
}
