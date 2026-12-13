export const config = {
  // The only hosts that load real standings. Everywhere else (your machine,
  // the published copy of main) the page uses the files in mock/.
  liveHosts: ["mergefest.channeli.in"],
  snapshotUrl: "/snapshot.json",
  finalUrl: "/final.json",
  homeUrl: "https://mergefest.channeli.in/",

  start: "2026-12-15T00:00:00+05:30",
  end: "2027-01-15T23:59:59+05:30",
  refreshMs: 60_000,
};
