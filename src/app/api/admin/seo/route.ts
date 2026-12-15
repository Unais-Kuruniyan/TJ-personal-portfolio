import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2/promise";
import { dbExecute, dbQuery } from "@/lib/db/pool";
import { requireAdminApi } from "@/lib/auth/api-guard";
import { seoSchema } from "@/lib/validations/cms";
import { CACHE_TAGS, invalidatePublicTags } from "@/lib/cache-tags";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const rows = await dbQuery<RowDataPacket[]>(
    "SELECT * FROM seo_metadata ORDER BY route_path ASC"
  );
  return NextResponse.json({ items: rows });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json();
  const parsed = seoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }
  const d = parsed.data;

  const res = await dbExecute(
    "INSERT INTO seo_metadata (route_path, meta_title, meta_description, canonical_url, og_image_url, robots_directive) VALUES (?, ?, ?, ?, ?, ?)",
    [
      d.route_path,
      d.meta_title,
      d.meta_description,
      d.canonical_url || null,
      d.og_image_url || null,
      d.robots_directive,
    ]
  );
  invalidatePublicTags([CACHE_TAGS.SEO], [d.route_path]);
  return NextResponse.json({ ok: true, id: res.insertId });
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json();
  const parsed = seoSchema.safeParse(body);
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const d = parsed.data;

  await dbExecute(
    "UPDATE seo_metadata SET route_path = ?, meta_title = ?, meta_description = ?, canonical_url = ?, og_image_url = ?, robots_directive = ? WHERE id = ?",
    [
      d.route_path,
      d.meta_title,
      d.meta_description,
      d.canonical_url || null,
      d.og_image_url || null,
      d.robots_directive,
      d.id,
    ]
  );
  invalidatePublicTags([CACHE_TAGS.SEO], [d.route_path]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await dbExecute("DELETE FROM seo_metadata WHERE id = ?", [id]);
  invalidatePublicTags([CACHE_TAGS.SEO], ["/"]);
  return NextResponse.json({ ok: true });
}
