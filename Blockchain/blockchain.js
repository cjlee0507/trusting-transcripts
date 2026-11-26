// Requires the SHA256 encryption algorithm from crypto-js
const SHA256 = require('crypto-js/SHA256');
var fs = require('fs');

// Class for block objects
class Block
{
    // Constructor for a standard block
    constructor(name, data, prevHash = '')
    {
        // Each block holds the person's name, desired data, hash of the previous block, and its own hash value
        this.name = name;
        this.data = data;
        this.prevHash = prevHash;
        this.hash = '';
    }

    // Function for creating hashes for indivdual blocks
    createHash()
    {
        return SHA256(this.index + this.prevHash + this.name+JSON.stringify(this.data)).toString();
    }
}

// Class for the blockchain
class Blockchain
{
    // Constructor for the blockchain that creates an initial block and sets the desired difficulty for mining blocks
    constructor() 
    {
        this.chain = [this.initialBlock()];
    }

    // Initializes the block chain with an emtpy block
    initialBlock()
    {
        return new Block("Initial Block", "");
    }

    // Function that adds a new block to the block chain
    addBlock(newBlock)
    {
        newBlock.prevHash = this.chain[this.chain.length - 1].hash;
        newBlock.hash = newBlock.createHash();
        this.chain.push(newBlock);
    }

    findBlock(searchName)
    {
       // Checks that the blockchain is valid first before continuing
       if(!this.checkValidity())
       {
            console.log("Invalid Blockchain");
            return;
       }

        // Iterates through a blockchain backwards. Ignores the first block in the chain since it is empty
       for(let i = this.chain.length - 1; i > 0; i--)
       {
            if(this.chain[i].name == searchName)
            {
                fs.writeFile('block.txt', this.chain[i].data, (err) => {if (err) throw err;});
            }
       } 
    }

    // Checks to make sure the blockchain is still valid with its data being unaltered
    checkValidity()
    {
        // Iterates through a blockchain backwards. Ignores the first block in the chain since it is empty
        for(let i = this.chain.length - 1; i > 0; i--)
        {
            // Generates the hash of block one to make sure it still matches the recorded hash
            if(this.chain[i].hash !== this.chain[i].createHash())
            {
                return false;
            }

            // Checks that the recorded previous hash matches the actual previous block hash
            if(this.chain[i].prevHash !== this.chain[i - 1].hash)
            {
                return false;
            }
        }

        // Returns true after checking the whole blockchain
        return true;
    }
}

//************
// For testing
//************

// For setting up a new blockchain
let ourChain = new Blockchain();

var AliceData = fs.readFileSync("TestCiphertexts/AliceCiphertext.txt").toString();
var BobData = fs.readFileSync("TestCiphertexts/BobCiphertext.txt").toString();

// Eve's data is just ciphertext.txt since it is the testing one
var EveData = fs.readFileSync("ciphertext.txt").toString();

var MalloryData = fs.readFileSync("TestCiphertexts/MalloryCiphertext.txt").toString();

ourChain.addBlock(new Block('Alice', AliceData));
ourChain.addBlock(new Block('Bob', BobData));
ourChain.addBlock(new Block('Eve', EveData));
ourChain.addBlock(new Block('Mallory', MalloryData));
//console.log(JSON.stringify(ourChain,null,4));
console.log('Is the blockchain valid? ' + ourChain.checkValidity());

// Search and retrieving data
ourChain.findBlock('Eve');