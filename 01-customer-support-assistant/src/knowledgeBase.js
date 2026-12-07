// Starter data for a fictional online store. The assistant must answer only from this.
export const STORE_NAME = "ShopEase";

export const knowledgeBase = {
  supportHours: "Monday to Saturday, 9:00 AM to 8:00 PM IST. Closed on Sundays and national holidays.",
  contact: {
    email: "support@shopease.example",
    phone: "1800-123-4567 (toll free)",
  },
  shipping: {
    standard: "3-5 business days, free on orders above Rs. 499, otherwise Rs. 49.",
    express: "1-2 business days for Rs. 149. Available in metro cities only.",
    tracking: "A tracking link is emailed and sent by SMS once the order is shipped.",
  },
  returns: {
    window: "30 days from delivery for unused items in original packaging.",
    nonReturnable: "Innerwear, perishable groceries, gift cards and personalised items.",
    process: "Go to My Orders > Select item > Request Return. Pickup is scheduled within 2 business days.",
  },
  refunds: {
    timeline: "Refunds are issued within 5-7 business days after the returned item passes quality check.",
    method: "Refunds go to the original payment method. Cash-on-delivery refunds go to the ShopEase wallet or a bank account.",
  },
  payments: {
    methods: "UPI, credit/debit cards, net banking, ShopEase wallet and cash on delivery (orders up to Rs. 10,000).",
    failedPayment: "If money was deducted but the order failed, it is automatically reversed within 3-5 business days.",
  },
  account: {
    passwordReset: "Use 'Forgot Password' on the login page; a reset link valid for 15 minutes is emailed.",
    deletion: "Account deletion can be requested from Settings > Privacy; it is completed within 7 days.",
  },
  orders: {
    cancellation: "Orders can be cancelled free of charge before they are shipped, from My Orders.",
    modification: "Delivery address can be changed only before the order is shipped.",
  },
};

export const CATEGORIES = ["orders", "shipping", "returns", "refunds", "payments", "account", "general"];
