import { isAdminSession } from "@/lib/admin-auth";
import { addProfilePhotos, deleteProfilePhoto, listProfilePhotos } from "@/lib/profile-photos";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

async function requireAdmin() {
  const jar = await cookies();
  return isAdminSession(jar.get("admin_session")?.value);
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  const listed = await listProfilePhotos();
  if (listed.error && !listed.photos.length) {
    return NextResponse.json({ error: listed.error, photos: [] }, { status: 502 });
  }
  return NextResponse.json({ photos: listed.photos });
}

export async function POST(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const form = await request.formData();
  const files = form.getAll("photos").filter((file) => file && typeof file.arrayBuffer === "function" && file.size > 0);
  if (!files.length) {
    return NextResponse.json({ error: "Add at least one photo." }, { status: 400 });
  }
  if (files.length > 8) {
    return NextResponse.json({ error: "Upload up to 8 photos at a time." }, { status: 400 });
  }

  const saved = await addProfilePhotos(files);
  if (saved.error && !saved.photos?.length) {
    return NextResponse.json({ error: saved.error }, { status: saved.status || 400 });
  }
  return NextResponse.json({ photos: saved.photos, error: saved.error || "" }, { status: saved.status || 201 });
}

export async function DELETE(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const removed = await deleteProfilePhoto(body.id);
  if (removed.error && !removed.photos) {
    return NextResponse.json({ error: removed.error }, { status: removed.status || 400 });
  }
  return NextResponse.json({ photos: removed.photos || [] });
}
