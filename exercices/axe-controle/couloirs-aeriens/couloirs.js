// @ts-check

export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 *
 * @param altitude L'altitude
 * @returns {*} Affichage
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
 * @param altitudes
 * @param altitude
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
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 */
export function checkCorridor(altitudes, altitude) {
    let count = 0;

    for (let i of altitudes) {

        if (i === altitude) {
            count++;
        }

        if(count > MAX_DRONES_PER_CORRIDOR){
            throw new Error(`Collision à ${altitude} m`);
        }


    }
    return count;
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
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
 * Produit un rapport sans propager les erreurs de validation.
 */
export function airspaceReport(altitudes) {
    try{

        return checkAirspace(altitudes);
    }catch(error){
        return `Alerte : ${error.message}`;
    }
}
