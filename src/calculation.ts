const BASE_VULN_MULTIPLIER = 1.5;

export function calculateAttackDmg(
  attackDmg: number,
  attackTimes: number,
  strength: number = 0,
  isEnemyVuln: boolean = false,
): number {
  if (attackDmg + strength <= 0 || attackTimes <= 0 || attackDmg < 0) {
    return 0; // не может быть отрицательного урона
  }
  /* Уязвимость может зависеть от реликвий, талантов, ослаблений, возможно от чего-то ещё.
  На текущий момент просто считаю, что если есть - умножай на 1.5
  В дальнейшем добавить логику */
  const vuln: number = isEnemyVuln ? BASE_VULN_MULTIPLIER : 1;

  return Math.floor((attackDmg + strength) * vuln) * attackTimes;
}
