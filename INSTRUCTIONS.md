# How to Run SpeedRunEthereum Locally

Since you are taking over the terminal, here are the step-by-step commands to get everything running. You will need **three separate terminal windows**.

## Terminal 1: The Blockchain
This starts your local Ethereum network (like a mini-mainnet on your computer).

```bash
yarn chain
```

*   **What it does:** spin up a local Hardhat/Anvil node.
*   **What to look for:** It will print a list of "Private Keys" (accounts pre-funded with fake ETH).
*   **Keep this running!** If you close this, your blockchain stops.

## Terminal 2: The Deployer
This puts your smart contracts onto that local blockchain.

```bash
yarn deploy
```

*   **What it does:** Compiles your Solidity contracts and sends them to the network running in Terminal 1.
*   **When to run it:**
    *   Run it once at the start.
    *   Run it **again** every time you edit your `.sol` contracts.
    *   (Tip: You can use `yarn deploy --reset` if you restart your chain and need to force a fresh deployment).

## Terminal 3: The Frontend
This starts the Next.js website so you can interact with your contracts.

```bash
yarn start
```

*   **What it does:** Starts a web server at `http://localhost:3000`.
*   **What to look for:** "Ready on http://localhost:3000".

---

## Summary
1.  `yarn chain` (Wait for it to be ready)
2.  `yarn deploy` (Wait for "Deploying..." success)
3.  `yarn start` (Go to localhost:3000)
