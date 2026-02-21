const fs = require('fs');

const sepoliaDeploy = JSON.parse(fs.readFileSync('packages/hardhat/deployments/sepolia/YourCollectible.json', 'utf8'));

const abiStr = JSON.stringify(sepoliaDeploy.abi, null, 12)
    .split('\n')
    .map((l, i) => i === 0 ? l : '          ' + l)
    .join('\n');

const content = `const contracts = {
  31337: [
    {
      name: "localhost",
      chainId: "31337",
      contracts: {
        YourCollectible: {
          address: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
          abi: ${abiStr},
        },
      },
    },
  ],
  11155111: [
    {
      name: "sepolia",
      chainId: "11155111",
      contracts: {
        YourCollectible: {
          address: "${sepoliaDeploy.address}",
          abi: ${abiStr},
        },
      },
    },
  ],
} as const;

export default contracts;
`;

fs.writeFileSync('packages/nextjs/generated/deployedContracts.ts', content);
console.log('Done! Address:', sepoliaDeploy.address);
