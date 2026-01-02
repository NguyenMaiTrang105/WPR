const { encryptText, decryptText } = require("./CryptoModule");
const crypto = require("crypto");
// Khóa 16 bytes
const SECRETE_KEY = "my-secret-password";

const key = crypto
  .createHash("sha256")
  .update(SECRETE_KEY)
  .digest()
  .subarray(0, 16); // lấy 16 byte đầu tiên

const plainText = "Hello Node.js Crypto!";

// Mã hóa
const encrypted = encryptText(plainText, key);
console.log("Encrypted text (Base64):", encrypted);

// Giải mã
const decrypted = decryptText(encrypted, key);
console.log("Decrypted text:", decrypted);
