import "@nomiclabs/hardhat-waffle";

export default {
  solidity: "0.8.4",
  networks: {
    hardhat: {
      chainId: 1337
    }
  },
  paths: {
    artifacts: './apps/dapp/src/artifacts',
  }
};