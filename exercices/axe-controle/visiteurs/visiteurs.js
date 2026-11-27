// @ts-check

export const UNIVERSITIES = [
  "Institut Lovelace",
  "Académie Babbage",
  "Université Hopper",
  "École Dijkstra",
  "Collège Von Neumann",
];

export const MASTER_REQUIRED = ["Institut Lovelace", "École Dijkstra"];

/**
 *
 * @param university Le nom de l'université
 * @returns {boolean} Si il existe dans la liste
 */

export function isKnownUniversity(university) {
let count = 0;
  for(let i = 0; i < UNIVERSITIES.length; i++) {
    if(university === UNIVERSITIES[i]) {
      return true;
    }
    else if(count === UNIVERSITIES.length - 1) {
      return false;
    }
    else if(university !== UNIVERSITIES[i]) {
      count++;
    }
  }
}

/**
 *
 * @param title Le nom de diplôme
 * @returns {number} Le nombre de diplôme
 */
export function titleLevel(title) {
  switch(title) {
    case "Master":
      return 2;
    case "Bachelor":
      return 1;
    default:
        return 0;
  }
}

/**
 *
 * @param university Le nom de l'université
 * @returns {boolean} Si il existe dans la liste
 */
export function requiresMaster(university) {
  let count = 0;
  for(let i = 0; i < MASTER_REQUIRED.length; i++) {
    if(university === MASTER_REQUIRED[i]) {
      return true;
    }
    else if(count === MASTER_REQUIRED.length - 1) {
      return false;
    }
    else if(university !== MASTER_REQUIRED[i]) {
      count++;
    }
  }
}

/**
 *
 * @param university L'université
 * @param title Le type de diplome
 * @returns {boolean} Est-ce que on a le droit ou pas
 */
export function isTrusted(university, title) {
  let count = 0;
  for(let i = 0; i < UNIVERSITIES.length; i++) {
    if((university === MASTER_REQUIRED[i] && titleLevel(title) === 2) || (university === UNIVERSITIES[i] && (titleLevel(title) >= 1) && university !== MASTER_REQUIRED[i])) {
      return true;
    }
    else if(count === UNIVERSITIES.length - 1) {
      return false;
    }
    else{
      count++;
    }
  }
}

/**
 *
 * @param university L'université
 * @param title Le type de diplome
 * @returns {string} Le status d'accés
 */
export function welcomeMessage(university, title) {
  for(let i = 0; i < UNIVERSITIES.length; i++) {
    if(!isKnownUniversity(university)) {
      return "Université inconnue";
    }
    else if(titleLevel(title) <= 0) {
      return "Titre inconnu";
    }
    else if(requiresMaster(university) && titleLevel(title) <= 1 ) {
      return "Master requis";
    }
    else{
      return "Bienvenue dans la Citadelle";
    }
  }

}

/**
 * Vérifie que tous les visiteurs sont fiables.
 */
export function allTrusted(universities, titles) {
  let count = 0;
  for(let i = 0; i < UNIVERSITIES.length; i++) {

    if(isTrusted(universities[i], titles[i])) {
      count++;
    }
    else if(count === universities.length) {
      return true;
    }
    else if(titles === null){
      return true;
    }
    else{
      return false;
    }



  }

}
