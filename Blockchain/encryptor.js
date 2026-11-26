var CryptoJS = require("crypto-js");
var fs = require('fs');

// Encrypts the data the inputted file and outputs a key and ciphertext to their own file
function encryptData(file)
{
    // Puts the information within a file into a string
    var fileData = fs.readFileSync(file).toString();

    // List of all lowercase/uppercase letters and numbers
    var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    // Generates a symmetrical key out of random characters
    var key = '';
    for(let i = 0; i < 62; i++) 
    {
        key += chars.charAt(Math.floor(Math.random() * 62));
    }

    // Encrypts the data
    var ciphertext = CryptoJS.AES.encrypt(fileData, key).toString();

    // Writes the key to a txt file
    fs.writeFile('key.txt', key, (err) => {if (err) throw err;});
    
    // writes the ciphertext to a txt file
    fs.writeFile('ciphertext.txt', ciphertext, (err) => {if (err) throw err;});
}

// Test encryption with transcript.txt
encryptData('EveTranscript.txt')