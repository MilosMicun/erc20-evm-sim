const memory ={};

// Write value to memory at given offset
function writeMemory(offset, value){
    memory[offset] = value;
}

// Read value from memory at given offset
function readMemory(offset){
    return memory[offset];
}

// Get a copy of memory
function getMemory(){
    return {...memory };
}

module.exports = { writeMemory, readMemory, getMemory };