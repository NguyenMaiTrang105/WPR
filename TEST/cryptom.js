const crypto = require("crypto");
function encryptText(plainText, key) {
  if (key.length !== 16) {
    throw new Error("Key must be 16 bytes long");
  }
  const cipher = crypto.createCipheriv("aes-128-ecb", key, null);
  let encrypted = cipher.update(plainText, "utf8", "base64");
  encrypted += cipher.final("base64");
  return encrypted;
}
function decryptText(encryptedText, key) {
  if (key.length !== 16) {
    throw new Error("Key must be 16 bytes long");
  }
  const decipher = crypto.createDecipheriv("aes-128-ecb", key, null);
  let decrypted = decipher.update(plainText, "utf8", "base64");
  decrypted += decipher.final("base64");
  return decrypted;
}
module.exports = { encryptText, decryptText };
