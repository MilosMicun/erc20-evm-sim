# ERC20 EVM Simulation

A minimal JavaScript simulation of ERC-20 token transfer execution in Ethereum Virtual Machine (EVM). 

This project demonstrates how calldata is constructed, how function arguments are loaded into the stack and memory, and how storage is updated during a token transfer.

## Tech Stack

- JavaScript (Node.js)
- Modular simulation: encoder.js, calldata.js, stack.js, memory.js, storage.js
- demoTransfer.js for full workflow

## Usage

1. Install Node.js if not already installed.
2. Open terminal in project folder.
3. Run demo:

```bash
node demoTransfer.js
Observe the output showing calldata, stack, memory, and storage updates.

Purpose
Educational demo to understand the inner workings of the EVM when executing smart contract functions.

yaml
Copy code
