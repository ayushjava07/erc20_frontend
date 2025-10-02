import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, TOKEN_ABI } from "./Constant";
declare global {
  interface Window {
    ethereum?: any;
  }
}
const App = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [mintValue, setMintValue] = useState<number | "">("");
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer: ethers.Signer = await provider.getSigner();
        const account = await provider.send("eth_requestAccounts", []);
        setAccount(account[0]);
        const newContract = new ethers.Contract(
          CONTRACT_ADDRESS,
          TOKEN_ABI,
          signer
        );
        setContract(newContract);
        console.log("contract:", newContract);
      } catch (error) {
        console.error("error connecting to wallet", error);
      }
    } else {
      alert("please install metamask");
    }
  };
  const getBalance = async () => {
    if (contract) {
      try {
        const userbalance = await contract.getUserBalance();
        setBalance(ethers.formatEther(userbalance));
        console.log("userbalance", balance);
      } catch (error) {
        console.error(error);
      }
    }
  };
  const HandleMint = async () => {
    if (!mintValue || mintValue <= 0) return alert("Enter a valid amount");

  if (contract && account) {
    const tx = await contract.mint( ethers.parseUnits(mintValue.toString(), 18));
    await tx.wait();
    alert("Tokens minted!");
  };}
  return (
    <div>
      <h1>MINT.FUN</h1>
      {account ? (
        <div>
          <p>CONNECTED ACCOUNT :{account}</p>
          <span>
            <button
              onClick={() => {
                setAccount(null);
              }}
            >
              Disconnect
            </button>
          </span>
          <br />
          <button onClick={getBalance}>Get balance</button>
          {balance && <p>TOKEN-BALANCE:{balance} </p>}
          <div>
            <input
              type="number"
              value={mintValue}
              onChange={(e) =>
                setMintValue(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              placeholder="Enter mint amount"
            />

            <button onClick={HandleMint}>MINT SPK TOKENS</button>
          </div>
        </div>
      ) : (
        <div>
          <button onClick={connectWallet}>CONNECT WALLET</button>
        </div>
      )}
    </div>
  );
};

export default App;
