import { Request, Response, NextFunction } from "express";
import { calculateCost } from "../pricing/calculateCost";
import { verifyPayment } from "../solana/verifyPayment";

export function payload402() {
  return async (req: Request, res: Response, next: NextFunction) => {
    const pricing = calculateCost(req.body);

    const paymentSignature = req.headers["x-payment-signature"] as string;

    if (!paymentSignature) {
      return res.status(402).json({
        error: "Payment required",
        amountLamports: pricing.amountLamports,
      });
    }

    const verification = await verifyPayment(
      paymentSignature,
      pricing.amountLamports
    );

    if (!verification.success) {
      return res.status(402).json({
        error: "Invalid or insufficient payment",
      });
    }

    next();
  };
}
