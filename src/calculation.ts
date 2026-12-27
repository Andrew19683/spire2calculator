const BASE_VULN_MULTIPLIER = 1.5;
const PAPER_PHROG_MULTIPLIER = 1.75;
const BASE_WEAK_MULTIPLIER = 0.75;

export function calculateAttackDmg(
  attackDmg: number,
  attackTimes: number,
  strength: number = 0,
  isEnemyVuln: boolean = false,
  isPlayerWeak: boolean = false,
  isPaperPhrog: boolean = false,
): number {
  if (attackDmg + strength <= 0 || attackTimes <= 0 || attackDmg < 0) {
    return 0; // не может быть отрицательного урона
  }
  /* Уязвимость может зависеть от реликвий, талантов, ослаблений, возможно от чего-то ещё.
  На текущий момент просто считаю, что если есть - умножай на 1.5
  В дальнейшем добавить логику */
  const vuln_multiplier: number = isPaperPhrog
    ? PAPER_PHROG_MULTIPLIER
    : BASE_VULN_MULTIPLIER;

  const vulnMultiplier: number = isEnemyVuln ? vuln_multiplier : 1;
  const weakMultiplier: number = isPlayerWeak ? BASE_WEAK_MULTIPLIER : 1;

  return (
    Math.floor((attackDmg + strength) * vulnMultiplier * weakMultiplier) *
    attackTimes
  );
}
