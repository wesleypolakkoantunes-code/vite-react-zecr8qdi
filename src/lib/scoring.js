export function calculatePoints(homeP, awayP, homeR, awayR) {
  if (homeP === homeR && awayP === awayR) return 25;

  const predWinner =
    homeP > awayP ? "H" : homeP < awayP ? "A" : "D";

  const realWinner =
    homeR > awayR ? "H" : homeR < awayR ? "A" : "D";

  if (predWinner === realWinner) return 6;

  if (homeP === homeR || awayP === awayR) return 3;

  return 0;
}