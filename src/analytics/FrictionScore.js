export function getFrictionScore({ rageClicks, errors }) {
  let score = rageClicks * 20 + errors * 30;
  return Math.min(score, 100);
}
