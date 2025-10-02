  declare global {
  interface window {
    ethereum?: ethers.providers.ExternalProvider
  }
}