// @ts-check

/**
 * Crée une fiche d'artefact.
 */
export function createArtifact(id, name, power) {
    return {
        id: id,
        name: name,
        power: power
    }
}

/**
 * Construit le libellé d'un artefact.
 */
export function artifactLabel(artifact) {
    let name = artifact.name;
    let power = artifact.power;
    return `${name} (${power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
export function upgradeArtifact(artifact, bonus) {


    return {
        id: artifact.id,
        name: artifact.name,
        power: artifact.power + bonus,
    };

}

/**
 * Crée une copie archivée d'un artefact.
 */
export function archiveArtifact(artifact) {
    return {
        archived: true,
        id: artifact.id,
        name: artifact.name,
        power: artifact.power

    };

}

/**
 * Convertit un artefact en chaîne JSON.
 */
export function toJson(artifact) {
    return JSON.stringify(artifact, null, 2);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
export function fromJson(text) {
    return JSON.parse(text);
}
