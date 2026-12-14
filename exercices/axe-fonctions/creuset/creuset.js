// @ts-check

import {averageFragments, countFragments, sumFragments} from '../fragments-energie/fragments.js';

/**
 * @param {string} name - Le nom de la formule.
 * @param {...number} ingredients - Les valeurs énergétiques des ingrédients.
 * @returns {{energy: number, ingredients: *[], name: *}} le titre d'affichage d'ensemble
 */
export function createFormula(name, ...ingredients) {
    return {
        energy: sumFragments(...ingredients),
        ingredients: ingredients,
        name: name
    };
}

/**
 *
 * @param {number} energy - L'énergie totale à répartir.
 * @param {number} parts - Le nombre de parts souhaité.
 * @returns {{remainder: number, share: number}} Un objet contenant la part entière et le reste.
 *
 */
export function splitEnergy(energy, parts) {
    let share = Math.floor(energy/parts);
    let remainder = Math.ceil(energy/parts - Math.floor(energy/parts));

    return {
        remainder,
        share
    };
}

/**
 *
 * @param formula le formule déjà créer
 * @returns {{average: number, count: number, max: number, min: number, name: *}} Retourne les parametre de la liste
 */
export function analyzeFormula(formula) {
    let max = Math.max(...formula.ingredients)
    if(max === -Infinity) {
        max = null;
    }
    let min = Math.min(...formula.ingredients)
    if(min === Infinity) {
        min = null;
    }
    let average = averageFragments(...formula.ingredients)
    if(isNaN(average)){
        average = null;
    }
    return {
        average: average,
        count: countFragments(...formula.ingredients),
        max: max,
        min: min,
        name: formula.name,
    }
}

/**
 *
 * @param {Formula} first - La première formule.
 * @param {Formula} second - La deuxième formule.
 * @returns {{gap: number, strongest: string | null}} L'écart d'énergie et le nom de la formule la plus forte (ou `null` en cas d'égalité).
 */
export function compareFormulas(first, second) {
    let strongest;

    if(first.energy - second.energy > 0) {

        strongest = first.name;
    }
    else if(first.energy - second.energy < 0) {
        strongest = second.name;
    }
    else{
        strongest = null;
    }

    return{
        gap: Math.abs(first.energy - second.energy),
        strongest: strongest
    }
}

/**
 *
 * @param {string} name - Le nom de la nouvelle formule fusionnée.
 * @param {Formula} first - La première formule.
 * @param {Formula} second - La deuxième formule.
 * @returns {Formula} La nouvelle formule résultant de la fusion.
 */
export function fuseFormulas(name, first, second) {
    return{
        energy: first.energy + second.energy,
        ingredients: first.ingredients.concat(second.ingredients),
        name: name
    }
}