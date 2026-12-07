// @ts-check

import {calculateEnergy} from "./energie.js";
import {multiplyEnergy} from "./energie.js";
import  {formatResult} from "./messages.js";

/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 */
export function createSynthesis(name, base, bonus = 0) {
  let numberCalculated = calculateEnergy(base, bonus);
  return formatResult(name, numberCalculated);
}

/**
 * Crée une synthèse avec une énergie multipliée.
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  let numberCalculated = multiplyEnergy(base, factor);
  return formatResult(name, numberCalculated);
}
