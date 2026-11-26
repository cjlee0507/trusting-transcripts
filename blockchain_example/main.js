const SHA256 = require('crypto-js/SHA256');

class Transfer{
    constructor(sender, receiver, data) {
        this.sender = sender;
        this.receiver = receiver;
        this.data = data;
    }
}
class Block{
    constructor(time, data, prevHash = '') {
        this.time = time;
        this.data = data;
        this.prevHash = prevHash;
        this.hash = '';
    }
    calculateHash(){
        return SHA256(this.index+this.prevHash+this.time+JSON.stringify(this.data)).toString();
    }
}

class Blockchain{
    constructor() {
        this.chain = [this.createGenesis()];
    }

    createGenesis(){
        return new Block("01/01/2023", "0");
    }
    getLatest(){
        return this.chain[this.chain.length - 1];
    }
    addBlock(newBlock){
        newBlock.prevHash = this.getLatest().hash;
        newBlock.hash = newBlock.calculateHash();
        this.chain.push(newBlock)
    }

    isValid(){
        for(let i = 1; i < this.chain.length; i++){
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i-1];

            if(currentBlock.hash !== currentBlock.calculateHash()){
                return false;
            }
            if(currentBlock.prevHash !== previousBlock.hash){
                return false;
            }
        }

        return true;
    }
}

let data1 = new Blockchain();


data1.addBlock(new Block('02/20/2023','DC518328'));
data1.addBlock(new Block( '02/20/2023','B0DF9745'));
data1.addBlock(new Block( '02/20/2023','9EF7971F'));
data1.addBlock(new Block( '02/20/2023','7F5ABDCB'));

console.log(JSON.stringify(data1,null,4));
console.log('Is blockchain valid? ' + data1.isValid());