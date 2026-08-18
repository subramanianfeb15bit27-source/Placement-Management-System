const crypto = require('crypto');

/**
 * Hashes a password using PBKDF2 (Native Node.js crypto - no bcrypt needed)
 * @param {string} password 
 * @returns {string} format: salt:hash
 */
const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return `${salt}:${hash}`;
};

/**
 * Verifies a password against a stored hash
 * @param {string} password - The plain text password
 * @param {string} storedHash - The stored salt:hash string
 * @returns {boolean}
 */
const verifyPassword = (password, storedHash) => {
    const [salt, originalHash] = storedHash.split(':');
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return hash === originalHash;
};

module.exports = { hashPassword, verifyPassword };