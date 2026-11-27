// @ts-check

/**
 *
 * @param fragments La valeur
 * @returns {number} La somme de fragments
 */
export function sumFragments(...fragments) {
  let sum = 0;
    for (const fragment of fragments) {
        sum += fragment;
  }
    return sum;
}

/**
 *
 * @param fragments La valeur
 * @returns {number} Le nombre de valeurs
 */
export function countFragments(...fragments) {
  let count = 0;
    for (const fragment of fragments) {
      count++;
  }
    return count;
}

/**
 *
 * @param fragments La valeur
 * @returns {number} La moyenne de valeurs
 */
export function averageFragments(...fragments) {
  return sumFragments(...fragments) / fragments.length;
}

/**
 *
 * @param base Parametre obligatoire
 * @param fragments La valeur
 * @returns {*} La somme de fragments calculé avec la base
 */
export function totalWithBase(base, ...fragments) {
  return base + sumFragments(...fragments);
}

/**
 *
 * @param name Le nom de la valeur
 * @param values La valeur
 * @returns {string} L'affichage d'ensemble
 */
export function formulaLabel(name, ...values) {
    return `${name} : ${countFragments(...values)} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
export function prepareMixture(name, ...values) {
  let total = sumFragments(...values);
  return `${name} = ${total}`;
}
