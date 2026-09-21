export function openingProbability(copies, deck = 40, hand = 5) {
  let miss = 1;
  for (let i = 0; i < hand; i++) miss *= (deck - copies - i) / (deck - i);
  return (1 - miss) * 100;
}
