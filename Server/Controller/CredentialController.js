import { issueStudyCredentialOnChain } from "../services/blockchain.service.js";
import StudySession from "../Model/StudySessionModel.js";

export const issueCredential = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware
    const { walletAddress } = req.body;

    // 1️⃣ Calculate verified study hours
    const sessions = await StudySession.find({ user: userId });

    const totalHours = sessions.reduce(
      (sum, s) => sum + s.duration,
      0
    ) / 60; // assuming duration stored in minutes

    if (totalHours < 10) {
      return res.status(400).json({
        message: "Not enough study hours"
      });
    }

    // 2️⃣ Push credential to blockchain
    const result = await issueStudyCredentialOnChain(
      walletAddress,
      Math.floor(totalHours)
    );

    // 3️⃣ Respond
    res.json({
      success: true,
      blockchainTx: result.txHash,
      hours: result.hours
    });

  } catch (err) {
    console.error("Blockchain Issuance Error:", err);
    res.status(500).json({ message: "Blockchain issuance failed", error: err.message });
  }
};