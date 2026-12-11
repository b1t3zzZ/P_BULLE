// @ts-check

export const DESCENT_SPEED = -10;
export const MAX_WIND = 3;

/**
 *
 * @param wind La force du vent
 * @returns {*} La nombre de la vitesse
 */
export function verticalSpeed(wind) {
    return DESCENT_SPEED + wind;
}

/**
 *
 * @param altitude L'altitude
 * @param wind La force du vent
 * @returns {*|number} Le resultat de changement
 */
export function nextAltitude(altitude, wind) {
    if (altitude + verticalSpeed(wind) <= 0) {
        return 0;
    } else {
        return altitude + verticalSpeed(wind);
    }
}

/**
 *
 * @returns {number} La valeur aléatoire
 */
export function randomWind() {
//   return Math.random() * (MAX_WIND - 0) + 0;
    return Math.random() * (MAX_WIND);
}

/**
 *
 * @param startAltitude Le nombre de l'altitude
 * @returns {number} La duration de landing
 */
export function landingDuration(startAltitude) {
    let second = 0;
    let altitude = startAltitude;

    while (altitude !== 0) {
        let vent = randomWind();

        altitude = nextAltitude(altitude, vent);

        second++;
    }
    return second;
}

/**
 *
 * @param startAltitude L'atitude
 * @param battery La battery du drone
 * @returns {boolean} Si il a réussi land
 */
export function hasGracefullyLanded(startAltitude, battery) {
    let second = 0;
    let wind;

    while (battery > 0 && startAltitude > 0) {
        wind = randomWind();

        startAltitude = nextAltitude(startAltitude, wind);

        second++;
        battery--;

    }

    return startAltitude <= battery * 10;
}
