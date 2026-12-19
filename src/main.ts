import "./style.css";

const BASE_VULN_MULTIPLIER = 1.5;

function calculateAttackDmg(
  attackDmg: number,
  attackTimes: number,
  strength: number = 0,
  isEnemyVuln: boolean = false,
): number {
  if (attackDmg + strength <= 0 || attackTimes <= 0) {
    return 0; // не может быть отрицательного урона
  }
  /* Уязвимость может зависеть от реликвий, талантов, ослаблений, возможно от чего-то ещё.
  На текущий момент просто считаю, что если есть - умножай на 1.5
  В дальнейшем добавить логику */
  const vuln: number = isEnemyVuln ? BASE_VULN_MULTIPLIER : 1;

  return Math.floor((attackDmg + strength) * attackTimes * vuln);
}

const strengthInput = document.getElementById(
  "strength",
) as HTMLInputElement | null;
const attackDmgInput = document.getElementById(
  "attack-dmg",
) as HTMLInputElement | null;
const attackTimesInput = document.getElementById(
  "attack-times",
) as HTMLInputElement | null;
const vulnCheckbox = document.getElementById(
  "is-vulnerable",
) as HTMLInputElement | null;
const totalDmgResult = document.getElementById("total-dmg");

function updateResult(): void {
  if (
    !strengthInput ||
    !attackDmgInput ||
    !attackTimesInput ||
    !vulnCheckbox ||
    !totalDmgResult
  ) {
    return;
  }

  const strength = Number(strengthInput.value) || 0;
  const attackDmg = Number(attackDmgInput.value) || 0;
  const attackTimes = Number(attackTimesInput.value) || 0;
  const isEnemyVuln = vulnCheckbox?.checked ?? false;

  const totalDmg = calculateAttackDmg(
    attackDmg,
    attackTimes,
    strength,
    isEnemyVuln,
  );
  totalDmgResult.textContent = totalDmg.toString();
}

strengthInput?.addEventListener("input", updateResult);
attackDmgInput?.addEventListener("input", updateResult);
attackTimesInput?.addEventListener("input", updateResult);
vulnCheckbox?.addEventListener("input", updateResult);

updateResult();
