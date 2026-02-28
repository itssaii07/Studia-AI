import { create } from "zustand";
import { BrowserProvider } from "ethers";

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  walletAddress: null,
  
  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },
  
  connectWallet: async () => {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed");
    }
    
    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      set({ walletAddress: accounts[0] });
      return accounts[0];
    } catch (error) {
      console.error("Wallet connection error:", error);
      throw error;
    }
  },
  
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    set({ token: null, walletAddress: null });
  },
}));
