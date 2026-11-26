var CryptoJS = require("crypto-js");
var fs = require('fs');

// Decrypts the given ciphertext using the given key and outputs the decrypted data into a txt file
function decryptData(cipherFile, key)
{
    // Reads in the data from the ciphertext and key files into their own strings
    var ciphertext = fs.readFileSync(cipherFile).toString();
    var key = fs.readFileSync(key).toString();

    // Decrypts the data into readable form
    var decryptedBytes  = CryptoJS.AES.decrypt(ciphertext.toString(), key);
    var plaintext = decryptedBytes.toString(CryptoJS.enc.Utf8);
 
    // writes the plaintext to a txt file
    fs.writeFile('decrypted.txt', plaintext, (err) => {if (err) throw err;});
}

// Test decryption using ciphertext.txt and key.txt
decryptData('block.txt', 'key.txt');