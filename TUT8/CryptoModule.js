const crypto = require("crypto");
const algorithm = "aes-128-ecb";
function encryptText(plainText, key) {
  if (key.length !== 16) throw new Error("Key must be 16 bytes long");
  const cipher = crypto.createCipheriv(algorithm, key, null);
  let encrypted = cipher.update(plainText, "utf8", "base64");
  encrypted += cipher.final("base64");
  return encrypted;
}
function decryptText(encryptedText, key) {
  if (key.length !== 16) {
    throw new Error("Key must be 16 bytes long");
  }
  const decipher = crypto.createDecipheriv(algorithm, key, null);
  let decrypted = decipher.update(encryptedText, "base64", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}
module.exports = { encryptText, decryptText };
