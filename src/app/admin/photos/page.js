import ProfilePhotosPanel from "@/components/admin/profile-photos-panel";
import { isAdminSession } from "@/lib/admin-auth";
import { listProfilePhotos } from "@/lib/profile-photos";
import { cookies } from "next/headers";

export const metadata = {
  title: "Profile photos",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProfilePhotosPage() {
  const jar = await cookies();
  const authed = await isAdminSession(jar.get("admin_session")?.value);
  const listed = authed ? await listProfilePhotos() : { photos: [], error: "" };

  return (
    <main className="overflow-y-auto px-6 pb-16 sm:px-10">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl leading-[0.95] font-extrabold tracking-[-0.045em] text-neutral-950">
          Profile photos
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-500">
          Upload more than one portrait. The homepage shows them one after another.
        </p>
        {listed.error ? <p className="mt-4 text-sm text-red-600">{listed.error}</p> : null}
        <ProfilePhotosPanel authed={authed} photos={listed.photos} />
      </div>
    </main>
  );
}
