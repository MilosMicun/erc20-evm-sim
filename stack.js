const stack = [];

// Push value onto stack
function pushStack(value) {
    stack.push(value);
}

// Pop value from stack
function popStack() {
    return stack.pop();
}

// Get current stack (copy)
function getStack() {
    return [...stack];
}

module.exports = { pushStack, popStack, getStack };
