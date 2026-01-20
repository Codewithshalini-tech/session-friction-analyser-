export function getFrictionScore({ rageClicks, errors }) {
  let score = 0;
  score += rageClicks * 20;
  score += errors * 30;
  return Math.min(score, 100);
}
