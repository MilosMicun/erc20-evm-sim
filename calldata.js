// Simulate CALLDATALOAD: read 32-byte slot from calldata at given offset (in bytes)
function callDataLoad(calldata, offset) {
    if (calldata.startsWith("0x")) calldata = calldata.slice(2);
    const start = offset * 2;   // 1 byte = 2 hex chars
    const end = start + 64;     // 32 bytes = 64 hex chars
    return calldata.slice(start, end);
}

module.exports = { callDataLoad };
