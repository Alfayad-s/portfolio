export const experiments = [
  {
    slug: "offline-sync",
    title: "Offline Sync Playground",
    summary: "Add an expense offline and see how it reaches the server exactly once.",
    publishedAt: "2026-12-07",
    question: "What happens to an expense when your connection drops?",
    lesson: "A queue holds changes on the device until the server can receive them. Reconnecting sends each pending change. The app marks it synced when the server acknowledges it.",
    production: "If the server saves an expense but its response gets lost, the device may send it again. Store a unique request key with the queued expense and reuse it on every retry. The server should enforce uniqueness and return the existing result for that key.",
    scenarios: [
      {
        title: "Logging expenses on the metro",
        situation: "A commuter logs chai and an auto fare before the signal returns.",
        response: "Keep both entries visible in the phone queue. Send them in order on reconnect and remove each only after the server confirms it.",
      },
      {
        title: "The save succeeds, but the reply is lost",
        situation: "The database commits the expense just as the phone loses its connection.",
        response: "Retry using the same key. Enforce uniqueness in the database so the second request returns the existing expense.",
      },
      {
        title: "The app closes before sync",
        situation: "Someone enters an expense offline and closes the app before reconnecting.",
        response: "Persist pending expenses and request keys on the device. Reload the queue when the app opens and retry when it can reach the API.",
      },
    ],
    related: [
      { href: "/projects/zyvault", title: "ZyVault", description: "A real expense tracker with voice input, local records and offline access." },
      { href: "/projects/hybridpro", title: "HybridPro", description: "A Flutter coaching app for logging workouts, meals and progress." },
      { href: "/projects/macflow", title: "MacFlow", description: "A native macOS utility for the notch, trackpad gestures and everyday Mac controls." },
    ],
  },
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));

export function groupExperimentsByMonth(entries) {
  const months = new Map();
  for (const experiment of entries) {
    const month = experiment.publishedAt.slice(0, 7);
    if (!months.has(month)) months.set(month, []);
    months.get(month).push(experiment);
  }
  return [...months];
}

export function formatExperimentDate(date, monthOnly = false) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
    ...(monthOnly ? {} : { day: "numeric" }),
  }).format(new Date(date));
}
