import { ethers } from "ethers";
import { VIVITSU_CREDENTIAL_ABI } from "../utils/VivitsuCredentialABI.js";

let vivitsuContract = null;

try {
  if (process.env.SEPOLIA_RPC_URL && process.env.BACKEND_PRIVATE_KEY) {
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    const backendWallet = new ethers.Wallet(
      process.env.BACKEND_PRIVATE_KEY,
      provider
    );

    vivitsuContract = new ethers.Contract(
      process.env.VIVITSU_CONTRACT_ADDRESS,
      VIVITSU_CREDENTIAL_ABI,
      backendWallet
    );
  } else {
    console.warn(
      `Blockchain Config Warning: Missing configuration.
       SEPOLIA_RPC_URL: ${!!process.env.SEPOLIA_RPC_URL}
       BACKEND_PRIVATE_KEY: ${!!process.env.BACKEND_PRIVATE_KEY}
       VIVITSU_CONTRACT_ADDRESS: ${process.env.VIVITSU_CONTRACT_ADDRESS}
       Blockchain features disabled.`
    );
  }
} catch (error) {
  console.warn(
    "Blockchain Config Error: Failed to initialize wallet or provider. Blockchain features disabled.",
    error.message
  );
}

export const issueStudyCredentialOnChain = async (
  userWalletAddress,
  verifiedHours
) => {
  if (!vivitsuContract) {
    throw new Error(
      "Blockchain service unavailable: Contract not initialized correctly."
    );
  }
  const tx = await vivitsuContract.issueCredential(
    userWalletAddress,
    verifiedHours
  );

  await tx.wait(); // wait for confirmation

  return {
    txHash: tx.hash,
    hours: verifiedHours
  };
};