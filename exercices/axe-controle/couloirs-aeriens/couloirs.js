// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 *
 * @param altitude L'altitude
 * @returns {*} Affichage de l'altitude, s'il est invalide - erreur
 */
export function validateAltitude(altitude) {
    switch (altitude) {
        case 50:
            return altitude;
        case 100:
            return altitude;
        case 150:
            return altitude;
        default:
            throw new Error(`Altitude interdite : ${altitude} m`);
    }
}

/**
 *
 * @param altitudes La liste des altitudes
 * @param altitude L'altitude qu'on veut chercher
 */
export function countAtAltitude(altitudes, altitude) {
    let count = 0;
    for (let i of altitudes) {
        if (i === altitude) {
            count++;
        }
    }
    return count;
}

/**
 *
 * @param altitudes La liste des altitudes
 * @param altitude L'altitude qu'on veut chercher
 * @returns {number} Le nombre des items dans cette liste
 */
export function checkCorridor(altitudes, altitude) {
    let count = 0;

    for (let i of altitudes) {
        if (i === altitude) {
            count++;
        }
        if (count > MAX_DRONES_PER_CORRIDOR) {
            throw new Error(`Collision à ${altitude} m`);
        }
    }
    return count;
}

/**
 *
 * @param {number[]} altitudes - La liste de toutes les altitudes des drones.
 * @returns {string} Un message confirmant que l'espace aérien est sûr.
 */
export function checkAirspace(altitudes) {
    for (let i of altitudes) {
        validateAltitude(i);
    }
    for (let i of altitudes) {
        checkCorridor(altitudes, i);
    }
    return "Espace aérien sûr";
}

/**
 *
 * @param {number[]} altitudes - La liste de toutes les altitudes des drones.
 * @returns {string} Le statut de l'espace aérien ou un message d'alerte détaillé.
 */
export function airspaceReport(altitudes) {
    try {
        return checkAirspace(altitudes);
    } catch (error) {
        return `Alerte : ${error.message}`;
    }
}
