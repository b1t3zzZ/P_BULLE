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
  if(altitude + verticalSpeed(wind) < 0) {
      return 0;
  }
  else{
      return altitude + verticalSpeed(wind)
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
 * Simule un atterrissage et compte sa durée.
 */
export function landingDuration(startAltitude) {
    let second = 0;

    while (startAltitude !== 0){
      let vent = randomWind();
      startAltitude = nextAltitude(startAltitude, vent);

      second++;
  }
  return second;
}

/**
 * Indique si le drone atterrit avant l'épuisement de sa batterie.
 */
export function hasGracefullyLanded(startAltitude, battery) {
    let second = 0;

    while (battery >= 0 || startAltitude > 0) {
      let vent = randomWind();
      startAltitude = nextAltitude(startAltitude, vent);
      second++;
      battery--;
      if (battery <= 0) {
          return false;
      }

  }
  return true;
}
