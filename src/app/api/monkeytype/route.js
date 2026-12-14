const API = "https://api.monkeytype.com";
const CACHE_SECONDS = 60 * 60;

let memory = { expires: 0, payload: null };

function apeKey() {
  return process.env.MONKEYTYPE_APE_KEY?.trim() || "";
}

function json(payload, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      "Cache-Control":
        status === 200
          ? `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`
          : "no-store",
    },
  });
}

async function monkeyFetch(path, { auth = true } = {}) {
  const headers = { Accept: "application/json" };
  if (auth) {
    const key = apeKey();
    if (!key) return { ok: false, status: 500, data: null, message: "" };
    headers.Authorization = `ApeKey ${key}`;
  }

  const response = await fetch(`${API}${path}`, {
    headers,
    cache: "no-store",
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  return {
    ok: response.ok,
    status: response.status,
    data: payload?.data ?? null,
    message: payload?.message || "",
  };
}

function bestWpm(entry) {
  if (!entry) return null;
  if (Array.isArray(entry)) {
    const top = entry.reduce((best, item) => {
      const wpm = Number(item?.wpm);
      if (!Number.isFinite(wpm)) return best;
      return !best || wpm > best.wpm ? { ...item, wpm } : best;
    }, null);
    return top;
  }
  if (typeof entry === "object") {
    const nested = Object.values(entry).flatMap((value) =>
      Array.isArray(value) ? value : value && typeof value === "object" ? [value] : [],
    );
    if (nested.length && !Number.isFinite(Number(entry.wpm))) {
      return bestWpm(nested);
    }
  }
  const wpm = Number(entry.wpm);
  return Number.isFinite(wpm) ? { ...entry, wpm } : null;
}

function pickPb(personalBests, mode, mode2) {
  const group = personalBests?.[mode];
  if (!group) return null;
  return bestWpm(group[String(mode2)] ?? group[mode2]);
}

function round(value, digits = 0) {
  const number = Number(value);
  if (!Number.isFinite(number)) return null;
  const factor = 10 ** digits;
  return Math.round(number * factor) / factor;
}

function buildPayload({ user, stats, streak, last, results, pb15, pb60 }) {
  const recent = Array.isArray(results.data) ? results.data : [];
  const name = user.data?.name || last.data?.name || "";
  const recentWpm = recent
    .map((item) => round(item?.wpm))
    .filter((value) => value != null)
    .slice(0, 12)
    .reverse();

  if (!recentWpm.length && last.data?.wpm != null) {
    recentWpm.push(round(last.data.wpm));
  }

  return {
    name,
    profileUrl: name
      ? `https://monkeytype.com/profile/${encodeURIComponent(name)}`
      : "https://monkeytype.com",
    lastWpm: round(last.data?.wpm),
    lastAcc: round(last.data?.acc, 1),
    lastMode: last.data ? `${last.data.mode || "time"} ${last.data.mode2 || ""}`.trim() : "",
    lastAt: last.data?.timestamp || null,
    pb15: round(pb15?.wpm),
    pb15Acc: round(pb15?.acc, 1),
    pb60: round(pb60?.wpm),
    pb60Acc: round(pb60?.acc, 1),
    streak: streak.data?.length ?? user.data?.streak ?? 0,
    maxStreak: streak.data?.maxLength ?? user.data?.maxStreak ?? 0,
    completedTests: stats.data?.completedTests ?? 0,
    timeTypingHours: round((stats.data?.timeTyping || 0) / 3600, 1),
    recentWpm,
  };
}

export async function GET() {
  if (!apeKey()) {
    return json({ error: "Monkeytype Ape Key is not configured." }, 503);
  }

  if (memory.payload && Date.now() < memory.expires) {
    return json(memory.payload);
  }

  // GET /users rejects Ape Keys. Stats, streak, and results accept them.
  const [stats, streak, last, results] = await Promise.all([
    monkeyFetch("/users/stats"),
    monkeyFetch("/users/streak"),
    monkeyFetch("/results/last"),
    monkeyFetch("/results?limit=12"),
  ]);

  if (!stats.ok && !last.ok && !results.ok) {
    const failed = [stats, last, results].find((item) => item.message) || stats;
    return json(
      { error: failed.message || "Could not load Monkeytype data." },
      failed.status >= 400 ? failed.status : 502,
    );
  }

  const recent = Array.isArray(results.data) ? results.data : [];
  const uid = last.data?.uid || recent.find((item) => item?.uid)?.uid;
  const profile = uid
    ? await monkeyFetch(`/users/${encodeURIComponent(uid)}/profile?isUid=true`, { auth: false })
    : { ok: false, data: null };

  const user = {
    data: profile.ok
      ? {
          name: profile.data?.name,
          personalBests: profile.data?.personalBests,
          streak: profile.data?.streak,
          maxStreak: profile.data?.maxStreak,
        }
      : { name: last.data?.name },
  };

  const personalBests = user.data?.personalBests || {};
  let pb15 = pickPb(personalBests, "time", 15);
  let pb60 = pickPb(personalBests, "time", 60);

  if (!pb15 || !pb60) {
    const [pb15Res, pb60Res] = await Promise.all([
      pb15 ? Promise.resolve({ data: null }) : monkeyFetch("/users/personalBests?mode=time&mode2=15"),
      pb60 ? Promise.resolve({ data: null }) : monkeyFetch("/users/personalBests?mode=time&mode2=60"),
    ]);
    pb15 = pb15 || bestWpm(pb15Res.data);
    pb60 = pb60 || bestWpm(pb60Res.data);
  }

  const payload = buildPayload({ user, stats, streak, last, results, pb15, pb60 });
  memory = { expires: Date.now() + CACHE_SECONDS * 1000, payload };
  return json(payload);
}
