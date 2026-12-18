// @ts-check

import {createArtifact, artifactLabel} from "../fiches-artefacts/artefacts.js";
import {isArchiveCode, normalizeArtifactName} from "../inventaire-archives/inventaire.js";

/**
 * Transforme une ligne du registre en fiche d'artefact.
 */
export function parseEntry(line) {
  line = line.split(";");
  for (const x of line) {
    line = line[x].trim();
  }

  if(!isArchiveCode(line[0])) {
    throw new Error(`Code invalide : ${line[0]}`);
  }

  if(!(typeof line[2] === "number")) {
    throw new Error(`Puissance invalide : ${line[1]}`);
  }


}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 */
export function buildRegistry(text) {
  // TODO
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 */
export function strongestArtifacts(registry, minPower = 0) {
  // TODO
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  // TODO
}

/**
 * Calcule la puissance totale du registre.
 */
export function totalPower(registry) {
  // TODO
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 */
export function groupByPowerLevel(registry) {
  // TODO
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 */
export function findByName(registry, name) {
  // TODO
}
