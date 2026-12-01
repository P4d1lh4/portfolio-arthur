/** @param {number} min @param {number} max @returns {number} */
export const rand = (min, max) => min + Math.random() * (max - min);

/** @template T @param {T[]} items @returns {T} */
export const pick = (items) => items[Math.floor(Math.random() * items.length)];
