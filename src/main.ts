import "./style.css";
import { calculateAttackDmg } from "./calculation";

const strengthCheckbox = document.getElementById(
  "strength-checkbox",
) as HTMLInputElement | null;
const strengthValue = document.getElementById(
  "strength-value",
) as HTMLInputElement | null;
const attackDmgInput = document.getElementById(
  "attack-dmg-1",
) as HTMLInputElement | null;
const attackTimesInput = document.getElementById(
  "attack-times-1",
) as HTMLInputElement | null;
const vulnCheckbox = document.getElementById(
  "is-vulnerable",
) as HTMLInputElement | null;
const weakCheckbox = document.getElementById(
  "is-weak",
) as HTMLInputElement | null;
const totalDmgResult = document.getElementById("total-dmg");
const attacksNodeList =
  (document.querySelector("#attacks-container ol") as HTMLOListElement) || null;
const paperPhrogCheckbox =
  (document.getElementById("paper-phrog") as HTMLInputElement) || null;

function updateResult(): void {
  if (
    !strengthCheckbox ||
    !strengthValue ||
    !attackDmgInput ||
    !vulnCheckbox ||
    !weakCheckbox ||
    !totalDmgResult ||
    !paperPhrogCheckbox
  ) {
    return;
  }

  const strength = strengthCheckbox.checked
    ? Number(strengthValue.value) || 0
    : 0;
  const isEnemyVuln = vulnCheckbox?.checked ?? false;
  const isPlayerWeak = weakCheckbox?.checked ?? false;
  const isPaperPhrog = paperPhrogCheckbox?.checked ?? false;
  const attackRows = attacksNodeList.querySelectorAll("li");
  let totalDmg = 0;
  attackRows.forEach((li) => {
    const attackDmgInput = li.querySelector(
      ".attack-dmg",
    ) as HTMLInputElement | null;
    const attackTimesInput = li.querySelector(
      ".attack-times",
    ) as HTMLInputElement | null;
    const attackDmgResult = li.querySelector("strong") as HTMLElement | null;
    if (!attackDmgInput || !attackTimesInput || !attackDmgResult) {
      throw new Error("Не хватает поля у атаки");
    }
    const attackDmg = Number(attackDmgInput.value) || 0;
    const attackTimes = Number(attackTimesInput.value) || 0;

    const calculatedDmg = calculateAttackDmg(
      Math.floor(attackDmg),
      Math.floor(attackTimes),
      Math.floor(strength),
      isEnemyVuln,
      isPlayerWeak,
      isPaperPhrog,
    );
    attackDmgResult.textContent = calculatedDmg.toString();
    totalDmg += calculatedDmg;
  });

  totalDmgResult.textContent = totalDmg.toString();
}

strengthCheckbox?.addEventListener("input", updateResult);
strengthValue?.addEventListener("input", () => {
  if (strengthCheckbox) {
    strengthCheckbox.checked = true;
  }
  updateResult();
});
attackDmgInput?.addEventListener("input", updateResult);
attackTimesInput?.addEventListener("input", updateResult);
vulnCheckbox?.addEventListener("input", updateResult);
weakCheckbox?.addEventListener("input", updateResult);
paperPhrogCheckbox?.addEventListener("input", updateResult);

updateResult();

const addAttackBtn =
  (document.getElementById("add-attack") as HTMLButtonElement) || null;

addAttackBtn.addEventListener("click", () => {
  addAttackRow();
  updateResult();
});

let liCount = 2; // возможно этот айдишник вообще не нужен и можно везде поудалять?
function addAttackRow() {
  const li = document.createElement("li");
  li.id = `attack-row-${liCount}`;
  const attackDmgLabel = document.createElement("label");
  attackDmgLabel.textContent = "Base dmg ";
  const inputDmg = document.createElement("input");
  inputDmg.type = "number";
  inputDmg.value = "6";
  inputDmg.min = "0";
  inputDmg.step = "1";
  inputDmg.id = `attack-dmg-${liCount}`;
  inputDmg.classList.add("attack-dmg");
  inputDmg.addEventListener("input", updateResult);
  attackDmgLabel.appendChild(inputDmg);
  const attackTimesLabel = document.createElement("label");
  attackTimesLabel.textContent = " times ";
  const inputTimes = document.createElement("input");
  inputTimes.type = "number";
  inputTimes.value = "1";
  inputTimes.min = "0";
  inputTimes.step = "1";
  inputTimes.id = `attack-times-${liCount}`;
  inputTimes.classList.add("attack-times");
  inputTimes.addEventListener("input", updateResult);
  attackTimesLabel.appendChild(inputTimes);
  const span = document.createElement("span");
  span.textContent = "; dmg = ";
  const strong = document.createElement("strong");
  strong.textContent = "6";
  const delAttackBtn = document.createElement("button");
  delAttackBtn.textContent = "×";
  delAttackBtn.id = `del-attack-${liCount}`;
  delAttackBtn.addEventListener("click", () => {
    li.remove();
    updateResult();
  });
  li.appendChild(attackDmgLabel);
  li.appendChild(attackTimesLabel);
  li.appendChild(span);
  li.appendChild(strong);
  li.appendChild(delAttackBtn);
  attacksNodeList.appendChild(li);
  liCount++;
}
