// @ts-check

/**
 *
 * @param base La valeur de la base
 * @param bonus La valeur du bonus
 * @returns {*} Le nombre d'addition
 */
export function calculateEnergy(base, bonus = 0) {
  return base + bonus;
}

/**
 *
 * @param energy L'energie
 * @param factor Le facteur
 * @returns {number} Le nombre multiplié
 */
export function multiplyEnergy(energy, factor = 2) {
  return energy * factor;
}
