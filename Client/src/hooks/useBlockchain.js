import { useState } from 'react';
import { BrowserProvider, Contract } from 'ethers';
import abi from '../config/abi.json';
import { useAuthStore } from '../stores/authStore';
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;
export const useBlockchain = () => {
    const { walletAddress } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const getContract = async () => {
        if (!window.ethereum) throw new Error("No crypto wallet found");
        const provider = new BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        return new Contract(CONTRACT_ADDRESS, abi, signer);
    };
    const storeDocHash = async (docId, hash) => {
        try {
            setLoading(true);
            const contract = await getContract();
            const tx = await contract.storeDocument(docId, hash);
            await tx.wait(); // Wait for confirmation
            console.log("Document stored!", tx.hash);
        } catch (error) {
            console.error("Error storing document:", error);
        } finally {
            setLoading(false);
        }
    };
    return { storeDocHash, loading };
};