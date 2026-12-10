// Same order the bot uses: points, then whoever reached them first, then handle.
function compare(a, b) {
  if (b.points !== a.points) return b.points - a.points;
  if (a.lastPointsAt !== b.lastPointsAt) {
    if (!a.lastPointsAt) return 1;
    if (!b.lastPointsAt) return -1;
    return a.lastPointsAt < b.lastPointsAt ? -1 : 1;
  }
  return a.handle.toLowerCase().localeCompare(b.handle.toLowerCase());
}

export function rankBoard(contributors, board) {
  const people = contributors
    .map((c) => ({
      handle: String(c.handle),
      year: Number(c.year),
      points: Number(c.points) || 0,
      lastPointsAt: c.lastPointsAt ?? null,
      solved: {
        easy: Number(c.solved?.easy) || 0,
        medium: Number(c.solved?.medium) || 0,
        hard: Number(c.solved?.hard) || 0,
      },
    }))
    .filter((c) => board !== "first" || c.year === 1)
    .sort(compare);

  return people.map((c, i) => ({ ...c, rank: i + 1 })).filter((c) => c.points > 0);
}
