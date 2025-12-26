export type PaymentResult = {
  success: boolean;
  reason?: string;
};

export type PricingResult = {
  amountLamports: number;
  reason?: string;
};
