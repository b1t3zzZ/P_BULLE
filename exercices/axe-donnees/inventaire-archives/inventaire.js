// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
export function addArtifact(inventory, artifact) {
    inventory.push(artifact);
    return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
export function removeLastArtifact(inventory) {
  return inventory.pop();

}

/**
 *
 * @param inventory Le Array
 * @param index Le position de supprime
 * @param artifact La valeur
 * @returns {*} Resultat renouvelle
 */
export function replaceArtifact(inventory, index, artifact) {

    inventory.splice(index, 1, artifact);
    return inventory;
}

/**
 * Recherche un artefact par son nom.
 */
export function findArtifact(inventory, name) {

    return inventory.find((names) => names === name);

}

/**
 * Normalise le nom d'un artefact.
 */
export function normalizeArtifactName(name) {

    return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
export function isArchiveCode(code) {

    return code.startsWith("ARC-");
}
