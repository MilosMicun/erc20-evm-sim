const storage = {
    balances:{}
};


// Write/update balance for an address
function writeBalance(address, amount){
    storage.balances[address] = (storage.balances[address] || 0) + Number(amount);
}


// Read balance for an address
function readBalance(address){
    return storage.balances[address] || 0;
}


// Get copy of the storage
function getStorage(){
    return JSON.parse(JSON.stringify(storage));
}

module.exports = { writeBalance, readBalance, getStorage };