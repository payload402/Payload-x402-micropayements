import { Connection, PublicKey } from "@solana/web3.js";
import { PaymentResult } from "../types";

const connection = new Connection(process.env.SOLANA_RPC_URL!);

export async function verifyPayment(
  signature: string,
  expectedAmount: number
): Promise<PaymentResult> {
  try {
    const tx = await connection.getTransaction(signature, {
      commitment: "confirmed",
    });

    if (!tx) {
      return { success: false, reason: "Transaction not found" };
    }

    // Simplified check (example)
    return { success: true };
  } catch (err) {
    return { success: false, reason: "Verification failed" };
  }
}
