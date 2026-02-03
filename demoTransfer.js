const { encodeTransfer } = require("./encoder");
const { callDataLoad } = require("./calldata");
const { pushStack, getStack } = require("./stack");
const { writeMemory, getMemory } = require("./memory");
const { writeBalance, getStorage } = require("./storage");

// Funkcija koja simulira transfer
function simulateTransfer(to, amountHex) {
    console.log("\n=== Simulating transfer ===");

    // 1️⃣ Encode calldata
    const calldata = encodeTransfer(to, amountHex);
    console.log("Calldata:", calldata);

    // 2️⃣ Simulacija stack i memory
    const stack = [];
    const memory = {};

    // Arg1: to address (offset 4)
    const arg1Slot = callDataLoad(calldata, 4);
    pushStack(arg1Slot);
    writeMemory(0, arg1Slot);

    // Arg2: amount (offset 36)
    const arg2Slot = callDataLoad(calldata, 36);
    pushStack(arg2Slot);
    writeMemory(32, arg2Slot);

    console.log("Stack:", getStack());
    console.log("Memory:", getMemory());

    // 3️⃣ Simulacija update storage
    const arg2Decimal = parseInt(arg2Slot, 16); // iz hex u decimal
    writeBalance(to, arg2Decimal);

    console.log("Storage after transfer:", getStorage());
}

// Test demo
simulateTransfer("0x1111111111111111111111111111111111111111", "64"); // 100
simulateTransfer("0x2222222222222222222222222222222222222222", "32"); // 50
