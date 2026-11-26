const crypto = require('crypto');
const buffer = require('buffer');
const prompt = require('prompt-sync')();

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {modulusLength: 2048,});

//console.log(publicKey.toString());

const input = prompt("Enter hash: ");

const data = Buffer.from(input);

const signature = crypto.sign('SHA256', data , privateKey);

//const inputKey = prompt("Enter public key: ");

const { privateKey1, publicKey1 } = crypto.generateKeyPairSync('rsa', {modulusLength: 2048,});

const isVerified = crypto.verify('SHA256', data, publicKey, signature);

console.log(`Is signature verified: ${isVerified}`);