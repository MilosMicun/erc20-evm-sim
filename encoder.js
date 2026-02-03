// Pad hex string to 32 bytes (64 hex chars)
function pad32(hex) {
    if (hex.startsWith("0x")) hex = hex.slice(2);
    return hex.padStart(64, "0");
}

// Encode transfer function (selector + arg1 + arg2)
function encodeTransfer(to, amountHex) {
    const selector = "a9059cbb"; // transfer(address,uint256)
    const arg1 = pad32(to);
    const arg2 = pad32(amountHex);
    return "0x" + selector + arg1 + arg2;
}

module.exports = { pad32, encodeTransfer };
