import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getCollection, tryWriteCollection } from '@/lib/cms/db';
import { normalizeProjectFields } from '@/lib/cms/projects';
import { isValidCollection } from '@/lib/cms/validate-collection';

type Item = { id: string; sortOrder: number } & Record<string, unknown>;

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ collection: string; id: string }> },
) {
  const deny = await requireAdmin(request);
  if (deny) return deny;

  const { collection, id } = await params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Invalid collection' }, { status: 400 });
  }

  const items = getCollection<Item>(collection);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  const body = (await request.json()) as Partial<Item>;
  const updated: Item = {
    ...items[index],
    ...body,
    id,
  };

  if (collection === 'projects') {
    if (!Array.isArray(updated.links)) {
      updated.links = (items[index].links as unknown[]) ?? [];
    }
    normalizeProjectFields(updated);
  }

  // Experience forms submit the full record, so replace it and drop fields the editor cleared.
  items[index] =
    collection === 'experience'
      ? ({
          ...body,
          id,
          sortOrder: typeof body.sortOrder === 'number' ? body.sortOrder : items[index].sortOrder,
        } as Item)
      : updated;
  const w = tryWriteCollection(collection, items);
  if (!w.ok) {
    return NextResponse.json({ error: w.error }, { status: 503 });
  }
  return NextResponse.json(items[index]);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ collection: string; id: string }> },
) {
  const deny = await requireAdmin(request);
  if (deny) return deny;

  const { collection, id } = await params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: 'Invalid collection' }, { status: 400 });
  }

  const items = getCollection<Item>(collection);
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  const w = tryWriteCollection(collection, filtered);
  if (!w.ok) {
    return NextResponse.json({ error: w.error }, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
