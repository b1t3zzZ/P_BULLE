// @ts-check

/**
 *
 * @param callback La fonction callback
 * @param delay Le delay defini
 */
export function runLater(callback, delay) {
  setTimeout(callback, delay);

}

/**
 * Transmet un message à un callback après un délai.
 */
export function sendSignal(message, delay, callback) {
  setTimeout(() => {
    callback(message);
  }, delay);
}

/**
 * Double une valeur puis la transmet à un callback après un délai.
 */
export function doubleLater(value, delay, callback) {
  setTimeout(() => {
    callback(value * 2);
  }, delay);
}

/**
 * Construit un statut puis le transmet après un délai.
 */
export function delayedStatus(name, delay, callback) {
  setTimeout(() => {
    callback(`${name} prêt`);
  }, delay);
}
