import "./style.css";
import { calculateAttackDmg } from "./calculation";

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
    Math.floor(attackDmg),
    Math.floor(attackTimes),
    Math.floor(strength),
    isEnemyVuln,
  );
  totalDmgResult.textContent = totalDmg.toString();
}

strengthInput?.addEventListener("input", updateResult);
attackDmgInput?.addEventListener("input", updateResult);
attackTimesInput?.addEventListener("input", updateResult);
vulnCheckbox?.addEventListener("input", updateResult);

updateResult();
